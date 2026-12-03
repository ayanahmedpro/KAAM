import { ArrowRight, Compass, Home, Mail, ShieldCheck, Wrench } from 'lucide-react';
import { CORE_SERVICES } from '../data/services';
import type { AppRoute } from '../components/Navbar';

interface NotFoundPageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

export function NotFoundPage({ navigate }: NotFoundPageProps) {
  return (
    <div className="min-h-[calc(100vh-12rem)] kaam-page-canvas py-14 px-6 flex items-center justify-center">
      <section className="max-w-3xl w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 space-y-8 shadow-sm">
        <div className="space-y-4 border-b border-slate-200 pb-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-teal-700">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>HTTP 404 · Page Not Found</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            404 — Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            The link you opened does not exist or may have moved. Use the shortcuts below to return
            to the Kaam homepage, browse skilled trades in the marketplace, or contact our support
            team.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Go to Homepage</span>
            </a>
            <a
              href="/app"
              onClick={(e) => {
                e.preventDefault();
                navigate('/app');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-900 text-sm font-semibold transition-colors"
            >
              <Wrench className="w-4 h-4 text-teal-700" aria-hidden="true" />
              <span>Open Marketplace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Popular Local Services on Kaam</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CORE_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`/app?post=1&service=${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/app', `post=1&service=${service.id}`);
                }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 text-xs font-semibold text-slate-800 hover:text-teal-700 transition-colors"
              >
                <span>{service.nameEn}</span>
                <span className="font-urdu text-teal-700">{service.nameUr}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('/about');
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              About Kaam
            </a>
            <a
              href="/founder"
              onClick={(e) => {
                e.preventDefault();
                navigate('/founder');
              }}
              className="font-semibold text-slate-700 hover:text-teal-700"
            >
              About the Founder
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-teal-700"
            >
              <Mail className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
              <span>Contact Support</span>
            </a>
          </div>
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              navigate('/privacy');
            }}
            className="inline-flex items-center gap-1 text-slate-600 hover:text-teal-700"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <span>Privacy &amp; Safety</span>
          </a>
        </div>
      </section>
    </div>
  );
}
