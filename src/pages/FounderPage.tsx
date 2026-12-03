import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  Layers,
  Palette,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { AppRoute } from '../components/Navbar';

interface FounderPageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

const FOUNDER_LINKEDIN_URL = 'https://www.linkedin.com/in/ayan-ahmed1712';

export function FounderPage({ navigate }: FounderPageProps) {
  return (
    <div className="kaam-page-canvas py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Founder Profile Header */}
        <article className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8">
          <header className="space-y-4 border-b border-slate-200 pb-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                کام · Founder Profile
              </p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
                <Award className="w-3.5 h-3.5 text-amber-700" />
                Silver Tier Swag Winner 2026
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl bg-gradient-to-b from-teal-50 to-teal-100/80 border border-teal-200 overflow-hidden shrink-0 flex items-end justify-center">
                  <picture className="w-full h-full flex items-end justify-center">
                    <source
                      srcSet="/assets/aistudio/Ayan-removebg-preview_83d6276d.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/aistudio/Ayan-removebg-preview_83d6276d.png"
                      alt="Ayan Ahmed — Founder of Empact and Kaam"
                      loading="lazy"
                      decoding="async"
                      width={337}
                      height={588}
                      className="w-full h-full object-contain object-bottom pt-1"
                    />
                  </picture>
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                    Ayan Ahmed
                  </h1>
                  <p className="text-sm font-medium text-teal-800 mt-1">
                    14 Years Old · AI CEO · Founder of Empact &amp; Kaam · Graphic Designer
                  </p>
                </div>
              </div>

              <a
                href={FOUNDER_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors shrink-0"
              >
                <span>Connect on LinkedIn</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </header>

          {/* Main Bio Description */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">About Ayan Ahmed</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>Ayan Ahmed</strong> is a <strong>14-year-old AI CEO</strong>,{' '}
              <strong>Silver Tier Swag Winner 2026</strong>, accomplished{' '}
              <strong>graphic designer</strong>, and the <strong>founder of Empact</strong> as well
              as the creator of the Kaam marketplace. Starting young in technology and visual design,
              he has designed, built, and delivered a wide range of digital initiatives, interactive
              applications, brand systems, and community-focused tools.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Combining product leadership with hands-on design craft, Ayan focuses on practical
              problem solving—turning everyday household challenges like finding trustworthy local
              skilled tradespeople into simple, transparent, and safe software experiences accessible
              in both English and Urdu.
            </p>
          </section>

          {/* Highlights Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Cpu className="w-4 h-4 text-teal-700" />
                <span>AI CEO at 14 Years Old</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Leading AI-driven product vision, rapid prototyping, and software execution across
                real-world service marketplaces and digital ventures.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Award className="w-4 h-4 text-amber-700" />
                <span>Silver Tier Swag Winner 2026</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Recognized as a Silver Tier Swag Winner 2026 for consistent building, community
                contribution, and technical creativity.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Palette className="w-4 h-4 text-teal-700" />
                <span>Graphic Designer &amp; Multi-Disciplinary Builder</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Crafted clean brand identities, UI systems, visual assets, and interactive web
                experiences—having built and accomplished many diverse creative and engineering
                projects.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Sparkles className="w-4 h-4 text-teal-700" />
                <span>Founder of Empact</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Founder of <strong>Empact</strong>, driving mission-focused technology, purposeful
                design, and practical tools that empower local communities and makers.
              </p>
            </div>
          </section>

          {/* Social Links & Direct Info */}
          <section className="rounded-xl bg-teal-50/70 border border-teal-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Briefcase className="w-4 h-4 text-teal-700" />
                <span>Official Social &amp; Professional Profile</span>
              </div>
              <p className="text-xs text-slate-700">
                LinkedIn:{' '}
                <a
                  href={FOUNDER_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-800 underline break-all"
                >
                  www.linkedin.com/in/ayan-ahmed1712
                </a>
              </p>
            </div>

            <a
              href={FOUNDER_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-teal-300 hover:border-teal-700 text-xs font-semibold text-teal-900 shrink-0"
            >
              <span>Open LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </section>

          {/* Footer Navigation */}
          <footer className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap gap-4">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline"
              >
                <Layers className="w-4 h-4" />
                Read About Kaam
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900"
              >
                <UserCheck className="w-4 h-4 text-teal-700" />
                Contact Us
              </a>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-teal-700"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
}
