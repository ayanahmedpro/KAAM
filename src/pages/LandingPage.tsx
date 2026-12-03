import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  History,
  Layers,
  MapPin,
  MessageSquare,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import serviceCarpentryWebp from '../assets/images/service_carpentry_craft_1795509896355.webp';
import serviceCleaningWebp from '../assets/images/service_home_cleaning_1795509896433.webp';
import servicePlumbingWebp from '../assets/images/service_plumbing_craft_1795509895343.webp';
import type { AppRoute } from '../components/Navbar';
import { LandingFaqSection } from '../components/LandingFaqSection';
import { OccasionHeaderArtwork } from '../components/OccasionStageLayer';
import { TradeIcon } from '../components/TradeIcon';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CORE_SERVICES, OTHER_PRESET_SERVICES } from '../data/services';
import heroBgVideo from '../media/worker_fixing_ac.mp4';
import type { ServiceTradeId } from '../types/kaam';

const ServiceCoverageMapSection = lazy(() =>
  import('../components/ServiceCoverageMapSection').then((m) => ({
    default: m.ServiceCoverageMapSection,
  }))
);

interface LandingPageProps {
  navigate: (route: AppRoute, query?: string) => void;
  onSelectService: (serviceId: ServiceTradeId) => void;
  onBookLocation: (city: string, area: string) => void;
}

export function LandingPage({ navigate, onSelectService, onBookLocation }: LandingPageProps) {
  const { language, t } = useLanguage();
  const { occasionTheme, themeDef } = useTheme();
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const belowFoldTriggerRef = useRef<HTMLDivElement | null>(null);
  const [mountBelowFold, setMountBelowFold] = useState(false);
  const publicBase = import.meta.env.BASE_URL || '/';

  useEffect(() => {
    let done = false;
    const activate = () => {
      if (!done) {
        done = true;
        setMountBelowFold(true);
      }
    };

    const el = belowFoldTriggerRef.current;
    let observer: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            activate();
            observer?.disconnect();
          }
        },
        { rootMargin: '500px 0px' }
      );
      observer.observe(el);
    }

    const fallbackTimer = window.setTimeout(activate, 1800);
    return () => {
      observer?.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const video = heroVideoRef.current;
    if (!video || prefersReducedMotion) return;

    const ensurePlay = () => {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      if (video.paused) {
        void video.play().catch(() => undefined);
      }
    };

    ensurePlay();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        ensurePlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div className="kaam-page-canvas text-slate-900">
      {/* Open, Airy Hero Section with Single Looping Background Video */}
      <section className="relative overflow-hidden kaam-page-canvas border-b border-slate-200/70">
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            disableRemotePlayback
            onCanPlay={() => {
              const prefersReducedMotion =
                typeof window !== 'undefined' &&
                window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
              const v = heroVideoRef.current;
              if (v && v.paused && !prefersReducedMotion) {
                v.muted = true;
                void v.play().catch(() => undefined);
              }
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          >
            <source src={heroBgVideo} type="video/mp4" />
            <source
              src={`${publicBase}assets/aistudio/Worker_fixing_air_conditioner_8c54fa0c_d1cbbe0a.mp4`}
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 kaam-hero-veil" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-16 sm:pt-20 lg:pt-24 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6 pt-2 sm:pt-4 lg:pt-8">
              {occasionTheme !== 'simple' && (
                <div className="inline-flex items-center gap-3 pr-3.5 py-1.5 pl-1.5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs">
                  <OccasionHeaderArtwork className="border-0 bg-transparent p-0" />
                  <div className="text-xs leading-tight">
                    <span className="font-bold text-teal-800 block">
                      {language === 'ur' ? themeDef.nameUr : themeDef.nameEn}
                    </span>
                    <span className="text-slate-600">{themeDef.visualSummaryEn}</span>
                  </div>
                </div>
              )}
              <h1
                className={`text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance ${
                  language === 'ur' ? 'font-urdu leading-[1.35]' : ''
                }`}
              >
                {t.heroHeadline}
              </h1>

            <p
              className={`text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl ${
                language === 'ur' ? 'font-urdu' : ''
              }`}
            >
              {t.heroSubheadline}
            </p>

            {/* Instant 3-step orientation strip */}
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs bg-white/90 border border-slate-200 rounded-xl p-3">
              <li className="flex items-start gap-2">
                <span className="font-mono-tabular font-bold text-teal-700 shrink-0">1.</span>
                <span className="text-slate-700 font-medium">Pick a trade &amp; offer your Rupee budget</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono-tabular font-bold text-teal-700 shrink-0">2.</span>
                <span className="text-slate-700 font-medium">Verified workers near you send live bids</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono-tabular font-bold text-teal-700 shrink-0">3.</span>
                <span className="text-slate-700 font-medium">Share 4-digit arrival PIN &amp; pay directly</span>
              </li>
            </ol>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="/app?post=1"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/app', 'post=1');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[46px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/signup"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/signup');
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[46px] text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-teal-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                {t.heroSecondaryCta}
              </a>
            </div>

            <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-teal-700 shrink-0" />
                <span>{t.heroTrustReal}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
                <span>{t.heroTrustMap}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                <span>{t.heroTrustPrivacy}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div
              data-testid="hero-custom-animation"
              className="w-full max-w-[540px] aspect-square overflow-hidden bg-transparent"
            >
              <iframe
                src={`${publicBase}assets/aistudio/kaam-hero_f225e881.html`}
                title="Kaam booking workflow animation"
                loading="lazy"
                className="w-full h-full border-0 bg-transparent block"
              />
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Core 6 Services Grid + Other Services Expansion */}
      <section id="services" className="scroll-mt-16 bg-white border-y border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-teal-700">{t.servicesSectionEyebrow}</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                {t.servicesSectionHeading}
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-sm">{t.servicesSectionSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                className="group text-left bg-[#FAFAF9] hover:bg-white border border-slate-200 hover:border-teal-700 rounded-2xl p-6 transition-all flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <TradeIcon trade={service.id} className="w-5 h-5" />
                    </div>
                    <span className="font-urdu text-lg font-semibold text-slate-700">
                      {service.nameUr}
                    </span>
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-bold text-slate-900 group-hover:text-teal-800 transition-colors ${
                        language === 'ur' ? 'font-urdu leading-[1.4]' : ''
                      }`}
                    >
                      {language === 'ur' ? service.nameUr : service.nameEn}
                    </h3>
                    <p
                      className={`text-sm text-slate-600 mt-1 leading-relaxed ${
                        language === 'ur' ? 'font-urdu leading-[1.7]' : ''
                      }`}
                    >
                      {language === 'ur' && service.taglineUr ? service.taglineUr : service.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-500 font-mono-tabular">
                    Typical: {service.typicalRangeLabel}
                  </span>
                  <span className="text-teal-700 font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                    Select
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Dedicated Other & Custom Service Grid Card */}
          <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2.5 text-teal-800">
                <Layers className="w-5 h-5 shrink-0" />
                <span className="text-sm font-bold">{t.otherServicesTitle}</span>
                <span className="font-urdu text-base font-semibold text-slate-700">
                  دیگر خدمات
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t.otherServicesHeadline}</h3>
              <p className="text-sm text-slate-600">{t.otherServicesDesc}</p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {OTHER_PRESET_SERVICES.slice(0, 8).map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => onSelectService('other')}
                  className="px-3 py-2 text-left rounded-xl bg-white border border-slate-200 hover:border-teal-700 transition-colors"
                >
                  <span className="block text-xs font-semibold text-slate-900 truncate">
                    {preset.name}
                  </span>
                  <span className="block font-urdu text-[11px] text-slate-500">
                    {preset.nameUr}
                  </span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onSelectService('other')}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap"
              >
                {t.otherCustomCta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Real Interactive Google Map with Neighborhood Location Names */}
      <div ref={belowFoldTriggerRef} id="coverage-map" className="scroll-mt-16">
        {mountBelowFold ? (
          <Suspense
            fallback={
              <section
                aria-label="Service coverage map loading"
                className="kaam-page-canvas py-14 lg:py-16"
              >
                <div className="max-w-7xl mx-auto px-6">
                  <div className="min-h-[560px] rounded-2xl border border-slate-200 bg-white/80 animate-pulse" />
                </div>
              </section>
            }
          >
            <ServiceCoverageMapSection
              language={language}
              t={t}
              onBookLocation={onBookLocation}
            />
          </Suspense>
        ) : (
          <section
            aria-label="Service coverage map loading"
            className="kaam-page-canvas py-14 lg:py-16"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="min-h-[560px] rounded-2xl border border-slate-200 bg-white/80" />
            </div>
          </section>
        )}
      </div>

      {/* Section 03: Why Kaam Exists + Workflow & Clickable Craft Showcase */}
      <section
        id="how-it-works"
        className="scroll-mt-16 bg-white border-y border-slate-200 py-14 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-teal-700">{t.whyEyebrow}</p>
              <h2
                className={`text-3xl font-bold tracking-tight text-slate-900 text-balance ${
                  language === 'ur' ? 'font-urdu leading-[1.35]' : ''
                }`}
              >
                {t.whyHeading}
              </h2>
            </div>
            <p
              className={`text-sm text-slate-600 max-w-md leading-relaxed ${
                language === 'ur' ? 'font-urdu leading-[1.7]' : ''
              }`}
            >
              {t.whySubheading}
            </p>
          </div>

          {/* Why Kaam Exists: Problem-Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold text-teal-700">01 · Fair Pricing</p>
              <h3
                className={`text-lg font-bold text-slate-900 ${
                  language === 'ur' ? 'font-urdu leading-[1.5]' : ''
                }`}
              >
                {t.whyProblem1Title}
              </h3>
              <p
                className={`text-sm text-slate-600 leading-relaxed ${
                  language === 'ur' ? 'font-urdu leading-[1.75]' : ''
                }`}
              >
                {t.whyProblem1Desc}
              </p>
            </div>

            <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold text-teal-700">02 · Exact Scope</p>
              <h3
                className={`text-lg font-bold text-slate-900 ${
                  language === 'ur' ? 'font-urdu leading-[1.5]' : ''
                }`}
              >
                {t.whyProblem2Title}
              </h3>
              <p
                className={`text-sm text-slate-600 leading-relaxed ${
                  language === 'ur' ? 'font-urdu leading-[1.75]' : ''
                }`}
              >
                {t.whyProblem2Desc}
              </p>
            </div>

            <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold text-teal-700">03 · Privacy Protection</p>
              <h3
                className={`text-lg font-bold text-slate-900 ${
                  language === 'ur' ? 'font-urdu leading-[1.5]' : ''
                }`}
              >
                {t.whyProblem3Title}
              </h3>
              <p
                className={`text-sm text-slate-600 leading-relaxed ${
                  language === 'ur' ? 'font-urdu leading-[1.75]' : ''
                }`}
              >
                {t.whyProblem3Desc}
              </p>
            </div>

            <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold text-teal-700">04 · Accountability</p>
              <h3
                className={`text-lg font-bold text-slate-900 ${
                  language === 'ur' ? 'font-urdu leading-[1.5]' : ''
                }`}
              >
                {t.whyProblem4Title}
              </h3>
              <p
                className={`text-sm text-slate-600 leading-relaxed ${
                  language === 'ur' ? 'font-urdu leading-[1.75]' : ''
                }`}
              >
                {t.whyProblem4Desc}
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-slate-200">
            <h3
              className={`text-xl font-bold text-slate-900 ${
                language === 'ur' ? 'font-urdu leading-[1.4]' : ''
              }`}
            >
              {t.howSectionHeading}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5">
                <SlidersHorizontal className="w-5 h-5 text-teal-700" />
                <h4 className="text-base font-bold text-slate-900">01. Clear Work Checklists</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tick exact repair or cleaning items and track live progress from Pending to Completed.
                </p>
              </div>

              <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5">
                <MapPin className="w-5 h-5 text-teal-700" />
                <h4 className="text-base font-bold text-slate-900">02. Live GPS Tracking Map</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  See neighborhood location names, live worker pins, distance in km, and active routes.
                </p>
              </div>

              <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5">
                <MessageSquare className="w-5 h-5 text-teal-700" />
                <h4 className="text-base font-bold text-slate-900">03. Inbox &amp; Custom Offers</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Message any worker anytime and exchange Custom Offers with work scope &amp; Rupee price.
                </p>
              </div>

              <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 space-y-2.5">
                <History className="w-5 h-5 text-teal-700" />
                <h4 className="text-base font-bold text-slate-900">04. Reviews &amp; Paid History</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Verified star ratings on worker profiles and real Completed Works &amp; Earnings logs.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onSelectService('plumber')}
              className="group text-left bg-white border border-slate-200 hover:border-teal-700 rounded-2xl overflow-hidden transition-colors"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={servicePlumbingWebp}
                  alt="Plumber repairing a kitchen sink pipe"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={597}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                    Plumbing &amp; Water Systems
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Clear checklist for taps, drains, motors, and sanitary fixtures.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                  Post Plumbing Task <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectService('carpenter')}
              className="group text-left bg-white border border-slate-200 hover:border-teal-700 rounded-2xl overflow-hidden transition-colors"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={serviceCarpentryWebp}
                  alt="Carpenter aligning cabinet hinges with hand tools"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={597}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                    Carpentry &amp; Woodwork
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Exact scope for locks, hinges, wardrobes, and custom fittings.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                  Post Carpentry Task <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectService('cleaner')}
              className="group text-left bg-white border border-slate-200 hover:border-teal-700 rounded-2xl overflow-hidden transition-colors"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={serviceCleaningWebp}
                  alt="Home cleaner detailing a sunlit living space"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={597}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                    Cleaning &amp; Pressing
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Room-by-room cleaning and doorstep clothes ironing on your schedule.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                  Post Cleaning Task <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <LandingFaqSection
        language={language}
        t={t}
        onPostTask={() => navigate('/app', 'post=1')}
        onNavigate={navigate}
      />

      {/* Dual Audience Conversion Grid */}
      <section className="kaam-page-canvas border-t border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-teal-700">For Households &amp; Offices</p>
                <h3 className="text-2xl font-bold text-slate-900">
                  Book trusted help with live tracking and direct Inbox chat
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 pt-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>See real registered workers on the neighborhood map with ratings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>Message any worker directly and agree on Custom Offers in Inbox</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>Follow step-by-step live status from Pending to Completed</span>
                  </li>
                </ul>
              </div>
              <div>
                <a
                  href="/app?post=1"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/app', 'post=1');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors"
                >
                  Create a Service Request
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-amber-700">For Skilled Workers · کاریگر</p>
                <h3 className="text-2xl font-bold text-slate-900">
                  Build your verified profile, earn star reviews, and grow earnings
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 pt-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>Publish your worker title, trades, base rate, and live neighborhood pin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>Send price bids or negotiate Custom Offers directly with clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>Track real Completed Works, Customer Reviews &amp; Paid Earnings</span>
                  </li>
                </ul>
              </div>
              <div>
                <a
                  href="/signup"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/signup');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors"
                >
                  Register as a Worker
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <nav
            aria-label="Explore Kaam trades and guides"
            className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-3"
          >
            <h3 className="text-sm font-bold text-slate-900">
              Explore Verified Trades &amp; Marketplace Guides
            </h3>
            <div className="flex flex-wrap gap-2 text-xs font-medium">
              {CORE_SERVICES.map((svc) => (
                <a
                  key={`dir-${svc.id}`}
                  href={`/app?post=1&service=${svc.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectService(svc.id);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
                >
                  Hire {svc.nameEn}
                </a>
              ))}
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
              >
                About Kaam
              </a>
              <a
                href="/founder"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/founder');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
              >
                Founder (Ayan Ahmed)
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
              >
                Contact Support
              </a>
              <a
                href="/client-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/client-policy');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
              >
                Client Fair Policy
              </a>
              <a
                href="/worker-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/worker-policy');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
              >
                Worker Conduct Policy
              </a>
            </div>
          </nav>
        </div>
      </section>

      {/* Persistent Floating Action Button for Immediate Task Creation */}
      <button
        type="button"
        onClick={() => navigate('/app', 'post=1')}
        className="hidden sm:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl shadow-lg shadow-slate-900/15 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        <Plus className="w-4 h-4 shrink-0" />
        <span>{t.postTaskFab}</span>
      </button>
    </div>
  );
}
