import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Breadcrumbs } from './components/Breadcrumbs';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { LiveNotificationToasts } from './components/LiveNotificationToasts';
import { Navbar, type AppRoute } from './components/Navbar';
import { OccasionBanner } from './components/OccasionBanner';
import { OccasionStageLayer } from './components/OccasionStageLayer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { AuthProvider, savePendingReferralCode } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { SERVICE_BY_ID } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { ClientPolicyPage } from './pages/ClientPolicyPage';
import { ContactPage } from './pages/ContactPage';
import { FounderPage } from './pages/FounderPage';
import { LandingPage } from './pages/LandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { WorkerPolicyPage } from './pages/WorkerPolicyPage';
import type { ServiceTradeId } from './types/kaam';
import { applyRouteSeo } from './utils/kaamLogic';

const MarketplacePage = lazy(() =>
  import('./pages/MarketplacePage').then((m) => ({ default: m.MarketplacePage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const UserProfilePage = lazy(() =>
  import('./pages/UserProfilePage').then((m) => ({ default: m.UserProfilePage }))
);
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const SignupPage = lazy(() =>
  import('./pages/SignupPage').then((m) => ({ default: m.SignupPage }))
);
const KaamAIPage = lazy(() =>
  import('./pages/KaamAI').then((m) => ({ default: m.KaamAI }))
);
const HiredJobsPage = lazy(() =>
  import('./pages/HiredJobsPage').then((m) => ({ default: m.HiredJobsPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-10 px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 animate-pulse">
          <div className="h-6 w-48 rounded-lg bg-slate-200" />
          <div className="h-4 w-80 max-w-full rounded bg-slate-100" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 h-80 bg-white border border-slate-200 rounded-2xl p-6 animate-pulse" />
          <div className="lg:col-span-6 h-80 bg-white border border-slate-200 rounded-2xl p-6 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export interface ParsedRouteLocation {
  route: AppRoute;
  service: ServiceTradeId;
  city: string;
  area: string;
  focusTaskForm: boolean;
  workerId: string;
  referralCode: string;
  tab: 'customer' | 'inbox' | 'worker' | 'earnings' | 'profile';
  conversationId: string;
  jobId: string;
  hiredView: 'client' | 'worker';
}

export function parseRouteFromLocation(initialUrl?: string): ParsedRouteLocation {
  let rawPath = '/';
  let rawSearch = '';

  if (typeof initialUrl === 'string' && initialUrl.length > 0) {
    const qIndex = initialUrl.indexOf('?');
    rawPath = qIndex >= 0 ? initialUrl.slice(0, qIndex) : initialUrl;
    rawSearch = qIndex >= 0 ? initialUrl.slice(qIndex) : '';
  } else if (typeof window !== 'undefined') {
    rawPath = window.location.pathname;
    rawSearch = window.location.search;
  }

  let path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  if (!path) path = '/';
  path = path.toLowerCase();

  const params = new URLSearchParams(rawSearch);
  const serviceParam = params.get('service') as ServiceTradeId | null;
  const service: ServiceTradeId =
    serviceParam && SERVICE_BY_ID[serviceParam] ? serviceParam : 'carpenter';
  const city = params.get('city')?.trim() || '';
  const area = params.get('area')?.trim() || '';
  const focusTaskForm = params.get('post') === '1';
  const workerId = params.get('worker')?.trim() || '';
  const referralCode = params.get('ref')?.trim() || '';
  const rawTab = params.get('tab');
  const tab =
    rawTab === 'inbox' ||
    rawTab === 'worker' ||
    rawTab === 'earnings' ||
    rawTab === 'profile'
      ? rawTab
      : 'customer';
  const conversationId = params.get('conv')?.trim() || '';
  const jobId = params.get('jobId')?.trim() || '';
  const hiredView: 'client' | 'worker' = params.get('view') === 'worker' ? 'worker' : 'client';

  if (path === '/login') return { route: '/login', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/signup') return { route: '/signup', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/about') return { route: '/about', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/founder') return { route: '/founder', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/contact') return { route: '/contact', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/privacy') return { route: '/privacy', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/terms') return { route: '/terms', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/client-policy') return { route: '/client-policy', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/worker-policy') return { route: '/worker-policy', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/profile') return { route: '/profile', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/admin') return { route: '/admin', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  if (path === '/hired-jobs' || path === '/my-jobs' || path === '/active-jobs') {
    return { route: '/hired-jobs', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  }
  if (path === '/ai' || path === '/kaam-ai' || path === '/kaamai') {
    return { route: '/ai', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  }
  if (path === '/app' || (path === '/' && params.get('autostart') === '1')) {
    return { route: '/app', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  }
  if (path === '/') {
    return { route: '/', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
  }
  return { route: '/404', service, city, area, focusTaskForm, workerId, referralCode, tab, conversationId, jobId, hiredView };
}

function KaamRouter({ initialUrl }: { initialUrl?: string }) {
  const initial = parseRouteFromLocation(initialUrl);
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [selectedService, setSelectedService] = useState<ServiceTradeId>(initial.service);
  const [selectedCity, setSelectedCity] = useState<string>(initial.city);
  const [selectedArea, setSelectedArea] = useState<string>(initial.area);
  const [focusTaskForm, setFocusTaskForm] = useState<boolean>(initial.focusTaskForm);
  const [preferredWorkerId, setPreferredWorkerId] = useState<string>(initial.workerId);
  const [initialTab, setInitialTab] = useState<'customer' | 'inbox' | 'worker' | 'earnings' | 'profile'>(initial.tab);
  const [activeMarketplaceTab, setActiveMarketplaceTab] = useState<'customer' | 'inbox' | 'worker' | 'earnings' | 'profile'>(initial.tab);
  const [navTick, setNavTick] = useState(0);
  const [initialConversationId, setInitialConversationId] = useState<string>(initial.conversationId);
  const [initialJobId, setInitialJobId] = useState<string>(initial.jobId);
  const [hiredView, setHiredView] = useState<'client' | 'worker'>(initial.hiredView);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    if (initial.referralCode) {
      savePendingReferralCode(initial.referralCode);
    }
  }, [initial.referralCode]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromLocation();
      setRoute(next.route);
      setSelectedService(next.service);
      if (next.city) setSelectedCity(next.city);
      if (next.area) setSelectedArea(next.area);
      setFocusTaskForm(next.focusTaskForm);
      setPreferredWorkerId(next.workerId);
      setInitialTab(next.tab);
      setActiveMarketplaceTab(next.tab);
      setNavTick((n) => n + 1);
      setInitialConversationId(next.conversationId);
      setInitialJobId(next.jobId);
      setHiredView(next.hiredView);
      if (next.referralCode) savePendingReferralCode(next.referralCode);
    };
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);

    window.addEventListener('popstate', onPopState);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, query?: string) => {
    const targetUrl = query ? `${nextRoute}?${query}` : nextRoute;
    if (typeof window !== 'undefined') {
      if (window.location.pathname + window.location.search !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      const next = parseRouteFromLocation();
      if (query?.includes('service=')) setSelectedService(next.service);
      if (next.city) setSelectedCity(next.city);
      if (next.area) setSelectedArea(next.area);
      setFocusTaskForm(next.focusTaskForm);
      setPreferredWorkerId(next.workerId);
      setInitialTab(next.tab);
      setActiveMarketplaceTab(next.tab);
      setNavTick((n) => n + 1);
      setInitialConversationId(next.conversationId);
      setInitialJobId(next.jobId);
      setHiredView(next.hiredView);
      if (next.referralCode) savePendingReferralCode(next.referralCode);
      setRoute(nextRoute);
      if (!query?.includes('jobId=')) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }
  }, []);

  const handleSelectServiceFromLanding = useCallback(
    (serviceId: ServiceTradeId) => {
      setSelectedService(serviceId);
      navigate('/app', `post=1&service=${serviceId}`);
    },
    [navigate]
  );

  const handleBookLocationFromLanding = useCallback(
    (city: string, area: string) => {
      setSelectedCity(city);
      setSelectedArea(area);
      const params = new URLSearchParams();
      params.set('post', '1');
      if (city.trim()) params.set('city', city.trim());
      if (area.trim()) params.set('area', area.trim());
      navigate('/app', params.toString());
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col kaam-page-canvas text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-teal-700 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar
        currentRoute={route}
        activeMarketplaceTab={activeMarketplaceTab}
        navigate={navigate}
      />
      <OccasionBanner />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {route !== '/' && (
          <div className="max-w-7xl mx-auto px-6 pt-5">
            <Breadcrumbs route={route} navigate={navigate} />
          </div>
        )}
        {route === '/' && (
          <LandingPage
            navigate={navigate}
            onSelectService={handleSelectServiceFromLanding}
            onBookLocation={handleBookLocationFromLanding}
          />
        )}
        {route === '/login' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <LoginPage navigate={navigate} />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/signup' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <SignupPage navigate={navigate} />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/profile' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <UserProfilePage navigate={navigate} />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/admin' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <AdminDashboardPage navigate={navigate} />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/app' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <MarketplacePage
                initialService={selectedService}
                initialCity={selectedCity || 'Lahore'}
                initialArea={selectedArea}
                focusTaskForm={focusTaskForm}
                initialWorkerId={preferredWorkerId}
                initialTab={initialTab}
                navTick={navTick}
                onTabChange={setActiveMarketplaceTab}
                initialConversationId={initialConversationId}
                initialJobId={initialJobId}
                navigate={navigate}
              />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/hired-jobs' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <HiredJobsPage
                initialJobId={initialJobId}
                initialView={hiredView}
                navigate={navigate}
              />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/ai' &&
          (hasMounted ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <KaamAIPage
                initialCity={selectedCity || 'Lahore'}
                initialArea={selectedArea}
                navigate={navigate}
              />
            </Suspense>
          ) : (
            <RouteLoadingFallback />
          ))}
        {route === '/about' && <AboutPage navigate={navigate} />}
        {route === '/founder' && <FounderPage navigate={navigate} />}
        {route === '/contact' && <ContactPage navigate={navigate} />}
        {route === '/privacy' && <PrivacyPolicyPage navigate={navigate} />}
        {route === '/terms' && <TermsConditionsPage navigate={navigate} />}
        {route === '/client-policy' && <ClientPolicyPage navigate={navigate} />}
        {route === '/worker-policy' && <WorkerPolicyPage navigate={navigate} />}
        {route === '/404' && <NotFoundPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
      <OccasionStageLayer />
      <LiveNotificationToasts navigate={navigate} />
      <ScrollToTopButton />
      <OfflineIndicator />
    </div>
  );
}

export default function App({ initialUrl }: { initialUrl?: string } = {}) {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <ThemeProvider initialUrl={initialUrl}>
            <KaamRouter initialUrl={initialUrl} />
          </ThemeProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
