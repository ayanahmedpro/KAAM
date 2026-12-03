import {
  ArrowRight,
  Award,
  BellRing,
  CheckCircle2,
  IdCard,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import type { AppRoute } from '../components/Navbar';
import { CORE_SERVICES, OTHER_PRESET_SERVICES } from '../data/services';

interface AboutPageProps {
  navigate: (route: AppRoute, query?: string) => void;
}

export function AboutPage({ navigate }: AboutPageProps) {
  return (
    <div className="kaam-page-canvas py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Hero Card */}
        <section className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                کام · About Kaam
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
                Direct, Transparent Local Home &amp; Trade Hiring
              </h1>
            </div>
            <span className="font-urdu text-3xl font-bold text-teal-700">کام</span>
          </div>

          <p className="text-base text-slate-700 leading-relaxed">
            <strong>Kaam (کام)</strong> is a community-first home and trade services marketplace built
            to connect households and businesses directly with nearby skilled tradespeople—without
            middleman broker markups, inflated agent commissions, or unclear on-site pricing.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Whether you need a leaking kitchen pipe repaired in Gulberg, a split AC serviced in DHA,
            custom carpentry in Bahria Town, or daily clothes ironing in Clifton, Kaam brings clear
            task checklists, live Google Maps neighborhood matching, direct Rupee offers, real-time
            inbox negotiation, CNIC identity verification, and verified customer reviews together in
            one place.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/app"
              onClick={(e) => {
                e.preventDefault();
                navigate('/app');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
            >
              Open Marketplace
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/founder"
              onClick={(e) => {
                e.preventDefault();
                navigate('/founder');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors"
            >
              Meet the Founder
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-slate-800 text-sm font-semibold transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>

        {/* Everything Kaam Includes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Transparent Rupee Pricing &amp; Structured Checklists
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every service category includes real itemized task checklists (such as tap repair, UPS
              wiring, deep kitchen cleaning, or AC coil wash) and typical Rupee price ranges.
              Customers propose their starting offer upfront, workers submit competitive bids or
              counter-offers, and neither side faces hidden agent fees.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Live Interactive Google Maps &amp; Custom Neighborhood Discovery
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Browse active professionals across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad,
              and Multan. Search any neighborhood (such as Baghbanpura or Lake City) or click
              directly on the interactive Google Map to pin and add your own housing society, view
              estimated arrival times, and save frequent searches for instant re-use.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Real-Time Chat, Direct Inbox &amp; Mutual Custom Offers
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Once a bid is accepted—or even before booking—customers and skilled workers can chat
              in real time via Firebase Firestore. Workers and clients can send structured Custom
              Offers right inside the Inbox specifying exact scope and Rupee pricing, starting the
              job only when both parties confirm.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
              <IdCard className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Mandatory CNIC KYC, Privacy Protection &amp; Safety Moderation
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All accounts require verified Name, Phone, Email, and private CNIC Front &amp; Back
              uploads reviewed by verified Kaam safety staff inside the Admin Dashboard. Customer
              street addresses and phone numbers stay strictly hidden in isolated Firestore sub-records
              until an offer is accepted, backed by a formal dispute &amp; complaint center.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
              <BellRing className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Real-Time Worker Job Alerts (FCM) &amp; Bid Badges
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Skilled workers receive instant Firebase Cloud Messaging push alerts and live in-app
              notifications whenever a matching task, direct request, or custom offer arrives.
              Customers see real-time profile notification badges the moment a worker submits a bid.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <Star className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Post-Completion Verified Reviews &amp; Ratings
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              After each completed job, customers submit a verified 1–5 star rating and written
              review tied directly to that completed booking. Average ratings and full review
              breakdowns appear publicly on worker profiles to reward honest, reliable craftspeople.
            </p>
          </div>
        </section>

        {/* Full Service Directory */}
        <section className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-xl font-bold text-slate-900">
              Complete Coverage Across Core &amp; Specialized Household Trades
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Every service listed on Kaam supports quick task selection, custom instructions, and
              direct worker offers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_SERVICES.filter((s) => s.id !== 'other').map((service) => (
              <a
                key={service.id}
                href={`/app?post=1&service=${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/app', `post=1&service=${service.id}`);
                }}
                className="p-4 rounded-xl bg-[#FAFAF9] border border-slate-200 hover:border-teal-700 space-y-1.5 transition-colors block"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{service.nameEn}</span>
                  <span className="font-urdu text-sm font-semibold text-teal-700">
                    {service.nameUr}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{service.tagline}</p>
                <p className="text-xs font-mono-tabular font-semibold text-teal-800">
                  {service.typicalRangeLabel}
                </p>
              </a>
            ))}
          </div>

          <div className="pt-2 space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">
              Additional Specialized Services (Under &ldquo;Other / Custom&rdquo;)
            </h3>
            <div className="flex flex-wrap gap-2">
              {OTHER_PRESET_SERVICES.map((item) => (
                <span
                  key={item.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAFAF9] border border-slate-200 text-xs font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
                  <span>{item.name}</span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono-tabular text-teal-800">
                    from Rs. {item.suggestedStartPrice.toLocaleString('en-US')}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Governance & Founder Callout */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>Built by Ayan Ahmed · Founder of Kaam &amp; Empact</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Have feedback, an inquiry, or a service complaint?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Reach out directly via our Contact Us page—every inquiry or complaint is logged and
              delivered straight to verified Kaam staff inside the Admin Center.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/founder"
              onClick={(e) => {
                e.preventDefault();
                navigate('/founder');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-700 text-sm font-semibold text-slate-800"
            >
              <Award className="w-4 h-4 text-teal-700" />
              About Founder
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
            >
              Contact Support
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
