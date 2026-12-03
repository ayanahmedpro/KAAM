import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AppLanguage } from '../types/kaam';

const LANG_STORAGE_KEY = 'kaam_ui_lang_v1';

const DICTIONARY = {
  en: {
    brandEn: 'Kaam',
    navServices: 'Services',
    navHowItWorks: 'How It Works',
    navCoverageMap: 'Areas Map',
    navMarketplace: 'Marketplace',
    navKaamAi: 'Kaam AI',
    navProfile: 'Profile',
    navAdmin: 'Admin',
    navClientPolicy: 'Client Policy',
    navWorkerPolicy: 'Worker Policy',
    navPrivacy: 'Privacy Policy',
    navTerms: 'Terms',
    navAbout: 'About Us',
    navFounder: 'About the Founder',
    navContact: 'Contact Us',
    navSignIn: 'Sign In',
    navCreateAccount: 'Create Account',
    navSignOut: 'Sign Out',
    navOpenMarketplace: 'Open Marketplace',
    langSwitchLabel: 'اردو',
    langSwitchAria: 'Switch language to Urdu',
    heroKicker: 'Direct Local Home & Trade Service Marketplace',
    heroHeadline: 'Hire trusted local workers directly—set your own price.',
    heroSubheadline:
      'Kaam connects households directly with nearby plumbers, carpenters, electricians, home cleaners, AC technicians, and ironers. Pick your exact tasks, propose a fair Rupee price, view real coverage areas on the live map, and hire with zero middleman markups.',
    heroPrimaryCta: 'Post a Task',
    heroSecondaryCta: 'Join as a Skilled Worker',
    heroTrustReal: 'Registered local workers—no fake listings',
    heroTrustMap: 'Live city & neighborhood Google Map',
    heroTrustPrivacy: 'Phone & address private until you accept',
    servicesSectionEyebrow: '01. Services We Provide',
    servicesSectionHeading:
      'Every household trade clearly defined—pick a service to start your task',
    servicesSectionSub:
      'See exact work items and typical Rupee rates before booking, or pick Other to request any custom repair.',
    otherServicesTitle: 'Other Services',
    otherServicesHeadline: 'Need a painter, mason, welder, mover, or custom repair?',
    otherServicesDesc:
      'Pick from 8 specialized trades below or write any custom service name in your task request.',
    otherCustomCta: 'Other / Custom',
    mapSectionEyebrow: '02. Real Interactive Service Map',
    mapSectionHeading: 'Explore live city neighborhoods & service coverage by location name',
    mapSectionSub:
      'Switch cities, search any area (like Bagbanpura), or click directly on the map (like Lake City) to select and add a location.',
    mapSearchPlaceholder: 'Search any neighborhood or housing society (e.g. Bagbanpura, Lake City)...',
    mapSearchCta: 'Search',
    mapClickHint: 'Tip: Click any location directly on the Google Map below to select & add it.',
    mapBookAreaCta: 'Post Task in This Area',
    whyEyebrow: '03. Why Kaam Exists & How It Works',
    whyHeading: 'Built to replace middlemen markups and guesswork with transparent local hiring',
    whySubheading:
      'Finding reliable home repair help usually means unverified phone numbers, inflated agent fees, and surprise prices at your door. Kaam puts both customers and skilled workers on one clear, fair platform.',
    whyProblem1Title: 'No Middleman Commissions',
    whyProblem1Desc:
      'Set your starting offer in Rupees, compare direct bids from nearby workers, and pay the agreed amount with zero broker markups.',
    whyProblem2Title: 'Structured Task Checklists',
    whyProblem2Desc:
      'Tick exact items (like tap repair or AC wash) beforehand so the worker arrives prepared and quotes accurately.',
    whyProblem3Title: 'Privacy Until You Accept',
    whyProblem3Desc:
      'Workers only see your neighborhood name and task checklist at first. Your street address and phone stay locked until you accept an offer.',
    whyProblem4Title: 'Verified History & Reviews',
    whyProblem4Desc:
      'Check completed job counts, real star ratings from past neighbors, and agree on any changes inside Inbox before extra work begins.',
    howSectionEyebrow: '03. Built for Reliability & Clarity',
    howSectionHeading: 'Four clear steps from posting a task to completed work',
    faqEyebrow: '04. Common Questions',
    faqHeading: 'Answers before you book',
    faqSubheading:
      'Clear details on booking steps, Rupee pricing, direct payment, privacy protection, and live tracking.',
    faqFilterAll: 'All Questions',
    faqFilterBooking: 'Booking & Privacy',
    faqFilterPayment: 'Pricing & Payment',
    faqFilterService: 'Service Process',
    faqSearchPlaceholder: 'Search topics (e.g. PIN, CNIC, payment, GPS, cancel)...',
    faqSearchClear: 'Clear search',
    faqExpandAll: 'Expand all',
    faqCollapseAll: 'Collapse all',
    faqNoMatchesTitle: 'No questions matched your search',
    faqNoMatchesDesc: 'Try a shorter keyword like PIN, Rupee, Inbox, or reset the category filter.',
    faqNoMatchesReset: 'Reset filters',
    faqCtaPrompt: 'Ready to get started? Sign in or create an account and post your task in under a minute.',
    postTaskFab: 'Post a Task',
    postTaskAuthTitle: 'Sign in or sign up before posting a task',
    postTaskAuthBody:
      'Creating a free account protects your home address and phone number, lets nearby verified workers send live Rupee bids, and keeps your order tracking and Inbox chat in one place.',
    postTaskSignInCta: 'Sign In to Post Task',
    postTaskSignUpCta: 'Create Free Account',
    workspaceTitle: 'Kaam Marketplace',
    tabRequestWork: 'Post Task',
    tabKaamAi: 'Kaam AI',
    tabInbox: 'Inbox',
    tabWorkerMode: 'Worker Mode',
    tabMyEarnings: 'My Earnings',
    tabProfileHistory: 'Profile & History',
    statusPending: 'Pending',
    statusAccepted: 'Accepted',
    statusInProgress: 'In Progress',
    statusCompleted: 'Completed',
    statusCancelled: 'Cancelled',
    completedWorksTitle: 'Completed Works',
    reviewsTitle: 'Verified Reviews & Ratings',
    inboxTitle: 'Direct Inbox & Custom Offers',
    sendCustomOffer: 'Send Custom Offer',
    acceptAndStartWork: 'Accept Offer & Start Work',
    messageWorker: 'Message',
  },
  ur: {
    brandEn: 'Kaam',
    navServices: 'خدمات',
    navHowItWorks: 'طریقہ کار',
    navCoverageMap: 'علاقائی نقشہ',
    navMarketplace: 'مارکیٹ پلیس',
    navKaamAi: 'کام اے آئی',
    navProfile: 'پروفائل',
    navAdmin: 'ایڈمن',
    navClientPolicy: 'کلائنٹ پالیسی',
    navWorkerPolicy: 'کاریگر پالیسی',
    navPrivacy: 'پرائیویسی پالیسی',
    navTerms: 'شرائط و ضوابط',
    navAbout: 'ہمارے بارے میں',
    navFounder: 'بانی کے بارے میں',
    navContact: 'رابطہ کریں',
    navSignIn: 'لاگ ان',
    navCreateAccount: 'اکاؤنٹ بنائیں',
    navSignOut: 'سائن آؤٹ',
    navOpenMarketplace: 'مارکیٹ کھولیں',
    langSwitchLabel: 'English',
    langSwitchAria: 'Switch language to English',
    heroKicker: 'مقامی گھریلو اور ہنرمند خدمات کا براہ راست پلیٹ فارم',
    heroHeadline: 'اپنی قیمت طے کریں۔ قریبی قابل اعتماد کاریگر براہ راست بلائیں۔',
    heroSubheadline:
      'کام (Kaam) گھروں اور دفاتر کو قریبی پلمبر، بڑھئی، الیکٹریشن، صفائی، اے سی ٹیکنیشن اور استری والے سے براہ راست جوڑتا ہے۔ کام کی فہرست منتخب کریں، روپے میں بجٹ لکھیں، لائیو نقشے پر علاقہ دیکھیں اور بغیر ایجنٹ کمیشن کے کاریگر ہائر کریں۔',
    heroPrimaryCta: 'کام پوسٹ کریں',
    heroSecondaryCta: 'بطور کاریگر شامل ہوں',
    heroTrustReal: 'اصل تصدیق شدہ مقامی کاریگر',
    heroTrustMap: 'علاقائی ناموں کے ساتھ لائیو گوگل میپ',
    heroTrustPrivacy: 'قبولیت تک پتہ اور فون محفوظ',
    servicesSectionEyebrow: '01. ہماری خدمات',
    servicesSectionHeading: 'ہر گھریلو کام واضح تفصیل کے ساتھ—بکنگ کے لیے سروس منتخب کریں',
    servicesSectionSub: '6 بنیادی گھریلو خدمات اور کسی بھی دیگر مرمت کے لیے کسٹم آپشن۔',
    otherServicesTitle: 'دیگر خدمات',
    otherServicesHeadline: 'پینٹر، مستری، ویلڈر، مالی یا کوئی اور کسٹم سروس چاہیے؟',
    otherServicesDesc: 'اضافی خدمات میں سے منتخب کریں یا خود اپنی سروس کا نام درج کریں۔',
    otherCustomCta: 'دیگر / کسٹم',
    mapSectionEyebrow: '02. لائیو علاقائی نقشہ',
    mapSectionHeading: 'مقام کے ناموں کے ساتھ شہر اور محلے کا نقشہ دیکھیں',
    mapSectionSub:
      'شہر تبدیل کریں، کوئی بھی علاقہ سرچ کریں (مثلاً باغبانپورہ)، یا نقشے پر براہ راست کلک کر کے مقام شامل کریں۔',
    mapSearchPlaceholder: 'کوئی بھی محلہ یا سوسائٹی تلاش کریں (مثلاً Bagbanpura, Lake City)...',
    mapSearchCta: 'تلاش کریں',
    mapClickHint: 'مشورہ: نیا مقام شامل کرنے کے لیے نیچے گوگل میپ پر براہ راست کسی بھی جگہ کلک کریں۔',
    mapBookAreaCta: 'اس علاقے میں کام پوسٹ کریں',
    whyEyebrow: '03. کام (Kaam) کا مقصد اور طریقہ کار',
    whyHeading: 'ایجنٹ کمیشن اور اندازوں کے بجائے شفاف اور براہ راست مقامی بکنگ',
    whySubheading:
      'قابل اعتماد کاریگر ڈھونڈنے میں غیر تصدیق شدہ نمبرز اور اچانک اضافی بل بڑی رکاوٹ ہیں۔ کام صارف اور ہنرمند دونوں کو ایک محفوظ اور منصفانہ پلیٹ فارم دیتا ہے۔',
    whyProblem1Title: 'کوئی ایجنٹ کمیشن نہیں',
    whyProblem1Desc: 'روپے میں اپنی پیشکش خود طے کریں، قریبی کاریگروں کی آفرز دیکھیں اور بغیر کمیشن کے طے شدہ رقم ادا کریں۔',
    whyProblem2Title: 'واضح کام کی چیک لسٹ',
    whyProblem2Desc: 'کام سے پہلے ضروری آئٹمز پر نشان لگائیں تاکہ کاریگر صحیح اوزاروں اور درست تخمینے کے ساتھ آئے۔',
    whyProblem3Title: 'قبولیت تک مکمل پرائیویسی',
    whyProblem3Desc: 'شروع میں صرف آپ کے علاقے کا نام نظر آتا ہے۔ مکمل پتہ اور فون نمبر صرف منظور شدہ کاریگر کو ملتا ہے۔',
    whyProblem4Title: 'تصدیق شدہ ریٹنگ اور ریکارڈ',
    whyProblem4Desc: 'کاریگر کے مکمل شدہ کام اور ریویوز دیکھیں اور اضافی کام سے پہلے ان باکس میں قیمت طے کریں۔',
    howSectionEyebrow: '03. اعتماد اور وضاحت',
    howSectionHeading: 'کام پوسٹ کرنے سے تکمیل تک چار آسان مراحل',
    faqEyebrow: '04. عام سوالات',
    faqHeading: 'بکنگ سے پہلے ضروری معلومات',
    faqSubheading: 'بکنگ، روپے میں قیمت، ادائیگی، پرائیویسی اور لائیو ٹریکنگ کے بارے میں مکمل وضاحت۔',
    faqFilterAll: 'تمام سوالات',
    faqFilterBooking: 'بکنگ اور پرائیویسی',
    faqFilterPayment: 'قیمت اور ادائیگی',
    faqFilterService: 'سروس کا طریقہ کار',
    faqSearchPlaceholder: 'سوال تلاش کریں (مثلاً پِن، شناختی کارڈ، ادائیگی، نقشہ)...',
    faqSearchClear: 'تلاش صاف کریں',
    faqExpandAll: 'سب کھولیں',
    faqCollapseAll: 'سب بند کریں',
    faqNoMatchesTitle: 'آپ کی تلاش کے مطابق کوئی سوال نہیں ملا',
    faqNoMatchesDesc: 'مختصر لفظ آزمائیں یا فلٹر ری سیٹ کر کے تمام سوالات دیکھیں۔',
    faqNoMatchesReset: 'فلٹر ری سیٹ کریں',
    faqCtaPrompt: 'شروع کرنے کے لیے تیار ہیں؟ لاگ ان یا سائن اپ کر کے ایک منٹ میں کام پوسٹ کریں۔',
    postTaskFab: 'کام پوسٹ کریں',
    postTaskAuthTitle: 'کام پوسٹ کرنے سے پہلے لاگ ان یا سائن اپ کریں',
    postTaskAuthBody:
      'مفت اکاؤنٹ بنانے سے آپ کا گھر کا پتہ اور فون نمبر محفوظ رہتا ہے، قریبی کاریگر لائیو آفرز بھیج سکتے ہیں، اور آپ کا چیٹ و آرڈر ریکارڈ ایک جگہ محفوظ رہتا ہے۔',
    postTaskSignInCta: 'لاگ ان کر کے پوسٹ کریں',
    postTaskSignUpCta: 'مفت اکاؤنٹ بنائیں',
    workspaceTitle: 'کام مارکیٹ پلیس',
    tabRequestWork: 'کام پوسٹ کریں',
    tabKaamAi: 'کام اے آئی',
    tabInbox: 'ان باکس',
    tabWorkerMode: 'کاریگر موڈ',
    tabMyEarnings: 'میری کمائی',
    tabProfileHistory: 'پروفائل اور ریکارڈ',
    statusPending: 'زیرِ التواء',
    statusAccepted: 'منظور شدہ',
    statusInProgress: 'کام جاری ہے',
    statusCompleted: 'مکمل',
    statusCancelled: 'منسوخ',
    completedWorksTitle: 'مکمل شدہ کام',
    reviewsTitle: 'تصدیق شدہ ریویوز اور ریٹنگ',
    inboxTitle: 'براہ راست ان باکس اور کسٹم آفرز',
    sendCustomOffer: 'کسٹم آفر بھیجیں',
    acceptAndStartWork: 'آفر قبول کریں اور کام شروع کریں',
    messageWorker: 'پیغام بھیجیں',
  },
} as const;

export type TranslationDict = { [K in keyof (typeof DICTIONARY)['en']]: string };

interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ur') {
        setLanguageState('ur');
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage write errors
    }
  }, [language]);

  const setLanguage = (lang: AppLanguage) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === 'en' ? 'ur' : 'en'));

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: DICTIONARY[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
