import { Bot, Briefcase, Globe, Inbox, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { partitionHiredJobs } from '../utils/kaamLogic';
import { BrandLogo } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallButton';

export type AppRoute =
  | '/'
  | '/login'
  | '/signup'
  | '/about'
  | '/founder'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/client-policy'
  | '/worker-policy'
  | '/profile'
  | '/admin'
  | '/app'
  | '/hired-jobs'
  | '/ai'
  | '/404';

export type MarketplaceTab = 'customer' | 'inbox' | 'worker' | 'earnings' | 'profile';

interface NavbarProps {
  currentRoute: AppRoute;
  activeMarketplaceTab?: MarketplaceTab;
  navigate: (route: AppRoute, query?: string) => void;
}

export function Navbar({ currentRoute, activeMarketplaceTab, navigate }: NavbarProps) {
  const {
    user,
    isStaff,
    bidNotifications,
    customerJobs,
    workerAssignedJobs,
    unreadWorkerNotificationCount,
    unreadCustomerNotificationCount,
    logout,
  } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const newBidCount = user ? bidNotifications.unseenBidCount : 0;
  const { activeHiredCount } = partitionHiredJobs(customerJobs, workerAssignedJobs);
  const totalInboxUnread = user
    ? unreadWorkerNotificationCount + unreadCustomerNotificationCount + bidNotifications.unseenBidCount
    : 0;

  const handleNav = (route: AppRoute, sectionHash?: string) => {
    setMobileOpen(false);
    navigate(route);
    if (sectionHash) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const handlePrimaryAction = async () => {
    setMobileOpen(false);
    if (!user) {
      navigate(currentRoute === '/login' ? '/signup' : '/login');
      return;
    }
    if (currentRoute === '/app') {
      await logout();
      navigate('/');
      return;
    }
    navigate('/app');
  };

  const primaryLabel = !user
    ? currentRoute === '/login'
      ? t.navCreateAccount
      : t.navSignIn
    : currentRoute === '/app'
      ? t.navSignOut
      : t.navOpenMarketplace;

  const navLinkBase =
    'hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700';

  return (
    <header className="sticky top-0 z-40 kaam-header-bar backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand logo + wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label="Kaam home"
          aria-current={currentRoute === '/' ? 'page' : undefined}
          className="whitespace-nowrap shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 rounded-lg"
        >
          <BrandLogo brandEn={t.brandEn} size="md" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-4 text-[13px] xl:text-sm font-medium text-slate-600"
        >
          <a
            href="/ai"
            aria-current={currentRoute === '/ai' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('/ai');
            }}
            className={`inline-flex items-center gap-1.5 ${navLinkBase} ${
              currentRoute === '/ai'
                ? 'text-teal-700 font-semibold'
                : 'text-teal-800 font-semibold'
            }`}
          >
            <Bot className="w-3.5 h-3.5 shrink-0" />
            <span>{t.navKaamAi}</span>
          </a>
          <a
            href="/about"
            aria-current={currentRoute === '/about' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about');
            }}
            className={`${navLinkBase} ${
              currentRoute === '/about' ? 'text-teal-700 font-semibold' : ''
            }`}
          >
            {t.navAbout}
          </a>
          <a
            href="/founder"
            aria-current={currentRoute === '/founder' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('/founder');
            }}
            className={`${navLinkBase} ${
              currentRoute === '/founder' ? 'text-teal-700 font-semibold' : ''
            }`}
          >
            {t.navFounder}
          </a>
          <a
            href="/contact"
            aria-current={currentRoute === '/contact' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className={`${navLinkBase} ${
              currentRoute === '/contact' ? 'text-teal-700 font-semibold' : ''
            }`}
          >
            {t.navContact}
          </a>
          {user && (
            <a
              href="/hired-jobs"
              aria-current={currentRoute === '/hired-jobs' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('/hired-jobs');
              }}
              className={`inline-flex items-center gap-1.5 ${navLinkBase} ${
                currentRoute === '/hired-jobs' ? 'text-teal-700 font-semibold' : ''
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 shrink-0" />
              <span>Hired Jobs</span>
              {activeHiredCount > 0 && (
                <span
                  data-testid="nav-hired-count-badge"
                  className="inline-flex items-center justify-center min-w-[1.2rem] h-5 px-1.5 rounded-full bg-teal-700 text-white text-[11px] font-bold font-mono-tabular leading-none"
                >
                  {activeHiredCount > 99 ? '99+' : activeHiredCount}
                </span>
              )}
            </a>
          )}
          {user && (
            <a
              href="/profile"
              aria-current={currentRoute === '/profile' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('/profile');
              }}
              aria-label={
                newBidCount > 0
                  ? `${t.navProfile} (${newBidCount} new ${newBidCount === 1 ? 'bid' : 'bids'})`
                  : t.navProfile
              }
              className={`inline-flex items-center gap-1.5 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                currentRoute === '/profile' ? 'text-teal-700 font-semibold' : ''
              } ${
                newBidCount > 0
                  ? 'px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 font-semibold no-underline'
                  : ''
              }`}
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navProfile}</span>
              {newBidCount > 0 && (
                <span
                  data-testid="profile-bid-badge"
                  className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-amber-600 text-white text-[11px] font-bold font-mono-tabular leading-none"
                >
                  {newBidCount > 99 ? '99+' : newBidCount}
                </span>
              )}
            </a>
          )}
          {isStaff && (
            <a
              href="/admin"
              aria-current={currentRoute === '/admin' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('/admin');
              }}
              className={`inline-flex items-center gap-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                currentRoute === '/admin'
                  ? 'text-teal-700 font-semibold'
                  : 'text-teal-800 font-semibold'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navAdmin}</span>
            </a>
          )}
        </nav>

        {/* Zone 3: Inbox (Marketplace only) + Language Switcher + Install App + Primary Action + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {currentRoute === '/app' && (
            <button
              type="button"
              data-testid="navbar-inbox-btn"
              onClick={() => {
                setMobileOpen(false);
                navigate('/app', 'tab=inbox');
              }}
              aria-label={
                totalInboxUnread > 0
                  ? `${t.tabInbox} (${totalInboxUnread} unread notifications)`
                  : `${t.tabInbox} & Notifications`
              }
              title={`${t.tabInbox} & Notifications`}
              className={`relative inline-flex items-center justify-center gap-1.5 px-2.5 min-w-[38px] h-[38px] rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                activeMarketplaceTab === 'inbox'
                  ? 'bg-teal-700 border-teal-700 text-white'
                  : 'bg-[#FAFAF9] hover:bg-slate-100 border-slate-300 text-slate-700'
              }`}
            >
              <Inbox className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline text-xs font-semibold">{t.tabInbox}</span>
              {totalInboxUnread > 0 && (
                <span
                  data-testid="navbar-inbox-badge"
                  className={`inline-flex items-center justify-center min-w-[1.2rem] h-5 px-1.5 rounded-full text-[11px] font-bold font-mono-tabular leading-none ${
                    activeMarketplaceTab === 'inbox'
                      ? 'bg-white text-teal-800'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {totalInboxUnread > 99 ? '99+' : totalInboxUnread}
                </span>
              )}
            </button>
          )}

          <div className="hidden md:block">
            <PWAInstallButton compact />
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.langSwitchAria}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-slate-700 bg-[#FAFAF9] hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <Globe className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span className={language === 'en' ? 'font-urdu text-sm leading-none' : ''}>
              {t.langSwitchLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={handlePrimaryAction}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[38px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {primaryLabel}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-1.5">
          <a
            href="/#services"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/', 'services');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navServices}
          </a>
          <a
            href="/#coverage-map"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/', 'coverage-map');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navCoverageMap}
          </a>
          <a
            href="/#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/', 'how-it-works');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navHowItWorks}
          </a>
          <a
            href="/app"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/app');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navMarketplace}
          </a>
          <a
            href="/ai"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/ai');
            }}
            className="flex items-center gap-2 py-2 text-sm font-semibold text-teal-800 hover:text-teal-700"
          >
            <Bot className="w-4 h-4 text-teal-700 shrink-0" />
            <span>{t.navKaamAi}</span>
          </a>
          {user && (
            <a
              href="/hired-jobs"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/hired-jobs');
              }}
              className="flex items-center justify-between py-2 text-sm font-medium text-slate-800 hover:text-teal-700"
            >
              <span className="inline-flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-teal-700" />
                <span>Hired Jobs</span>
              </span>
              {activeHiredCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-teal-700 text-white text-[11px] font-bold font-mono-tabular leading-none">
                  {activeHiredCount > 99 ? '99+' : activeHiredCount}
                </span>
              )}
            </a>
          )}
          {user && (
            <a
              href="/profile"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/profile');
              }}
              aria-label={
                newBidCount > 0
                  ? `${t.navProfile} (${newBidCount} new ${newBidCount === 1 ? 'bid' : 'bids'})`
                  : t.navProfile
              }
              className="flex items-center justify-between py-2 text-sm font-medium text-slate-800 hover:text-teal-700"
            >
              <span className="inline-flex items-center gap-2">
                <User className="w-4 h-4 text-teal-700" />
                <span>{t.navProfile}</span>
              </span>
              {newBidCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-amber-600 text-white text-[11px] font-bold font-mono-tabular leading-none">
                  {newBidCount > 99 ? '99+' : newBidCount}
                </span>
              )}
            </a>
          )}
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navAbout}
          </a>
          <a
            href="/founder"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/founder');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navFounder}
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navContact}
          </a>
          <a
            href="/client-policy"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/client-policy');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navClientPolicy}
          </a>
          <a
            href="/worker-policy"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/worker-policy');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navWorkerPolicy}
          </a>
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/privacy');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navPrivacy}
          </a>
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/terms');
            }}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            {t.navTerms}
          </a>
          {isStaff && (
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/admin');
              }}
              className="flex items-center gap-2 py-2 text-sm font-semibold text-teal-800 hover:text-teal-700"
            >
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>{t.navAdmin}</span>
            </a>
          )}
          {!user && (
            <a
              href="/signup"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/signup');
              }}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
            >
              Sign Up
            </a>
          )}
          <div className="pt-2 flex flex-col gap-2">
            <PWAInstallButton />
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="w-full py-2.5 px-4 min-h-[44px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {primaryLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
