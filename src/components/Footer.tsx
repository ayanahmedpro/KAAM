import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';
import type { AppRoute } from './Navbar';
import { OccasionMotifIcon } from './OccasionMotifIcon';
import { SafetyTips } from './SafetyTips';

interface FooterProps {
  navigate: (route: AppRoute) => void;
}

export function Footer({ navigate }: FooterProps) {
  const { isStaff } = useAuth();
  const { language, t } = useLanguage();
  const { occasionTheme, themeDef } = useTheme();
  const [safetyTipsOpen, setSafetyTipsOpen] = useState(false);

  return (
    <footer className="kaam-footer-bar border-t mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-3">
            <BrandLogo brandEn={t.brandEn} size="md" />
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Direct, transparent hiring for everyday household and trade work. Pick your service,
              add clear task details, name your price, track nearby workers on the live map, and
              negotiate custom offers in your inbox.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-slate-900">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="/app"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/app');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navOpenMarketplace}
                </a>
              </li>
              <li>
                <a
                  href="/hired-jobs"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/hired-jobs');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  Hired &amp; Active Jobs
                </a>
              </li>
              <li>
                <a
                  href="/ai"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/ai');
                  }}
                  className="hover:text-teal-700 font-semibold text-teal-800 transition-colors"
                >
                  {t.navKaamAi}
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navAbout}
                </a>
              </li>
              <li>
                <a
                  href="/founder"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/founder');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navFounder} (Ayan Ahmed)
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    if (window.location.pathname !== '/') {
                      navigate('/');
                      window.setTimeout(() => {
                        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    } else {
                      document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  Help &amp; FAQ
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navContact}
                </a>
              </li>
              {isStaff && (
                <li>
                  <a
                    href="/admin"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/admin');
                    }}
                    className="hover:text-teal-700 font-semibold text-teal-800 transition-colors"
                  >
                    {t.navAdmin}
                  </a>
                </li>
              )}
              <li>
                <a
                  href="/profile"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/profile');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  My Profile &amp; Tasks
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/login');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  Log In
                </a>
              </li>
              <li>
                <a
                  href="/signup"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/signup');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  Sign Up as Customer or Worker
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-slate-900">Policies &amp; Legal</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="/client-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/client-policy');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navClientPolicy}
                </a>
              </li>
              <li>
                <a
                  href="/worker-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/worker-policy');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navWorkerPolicy}
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/privacy');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navPrivacy}
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/terms');
                  }}
                  className="hover:text-teal-700 transition-colors"
                >
                  {t.navTerms}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  data-testid="footer-safety-conduct-btn"
                  onClick={() => setSafetyTipsOpen(true)}
                  className="inline-flex items-center gap-1.5 font-semibold text-teal-800 hover:text-teal-700 hover:underline transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Safety &amp; Conduct</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} کام · Kaam Services Marketplace. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            {occasionTheme !== 'simple' && (
              <span
                data-testid="footer-occasion-badge"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-teal-200 bg-teal-50 text-teal-800 font-semibold"
              >
                <OccasionMotifIcon motif={themeDef.motif} className="w-3.5 h-3.5" />
                <span>
                  {language === 'ur' ? themeDef.nameUr : themeDef.nameEn}
                </span>
              </span>
            )}
            <p>Privacy-first contact protection · Direct offer negotiation</p>
          </div>
        </div>
      </div>

      <SafetyTips
        open={safetyTipsOpen}
        onClose={() => setSafetyTipsOpen(false)}
        navigate={navigate}
      />
    </footer>
  );
}
