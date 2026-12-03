import type { AppRoute } from '../components/Navbar';

interface LegalPageProps {
  navigate: (route: AppRoute) => void;
}

export function PrivacyPolicyPage({ navigate }: LegalPageProps) {
  return (
    <div className="kaam-page-canvas py-12 px-6">
      <article className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            کام · Kaam Legal · Last updated November 24, 2026
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Privacy Policy</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            This Privacy Policy explains how Kaam (کام) collects, protects, and limits access to
            your personal information when you hire skilled workers or offer trade services on our
            platform.
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            When you sign up with Google or email, we collect your display name, verified email
            address, and optional phone number and default service neighborhood. If you create a
            worker profile, we store your worker title, selected trade categories, city, service
            area, base rate, years of experience, and short professional bio.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            2. Strict Isolation of Phone Numbers &amp; Street Addresses
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Open job requests visible to nearby workers only display your general neighborhood/city,
            selected work checklist, and offered price. Your exact street address and contact phone
            number are stored in an isolated private record and are{' '}
            <span className="font-semibold text-slate-900">
              only unlocked for the specific worker whose offer you explicitly accept
            </span>
            . Unassigned workers and the general public cannot read your phone number, email, or
            home address.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            3. Live Location, Google Maps Integration &amp; Revocable Consent
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Kaam integrates Google Maps features to display nearby worker pins, neighborhood labels,
            and active job tracking routes. Use of map features is subject to the{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline"
            >
              Google Maps End User Additional Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline"
            >
              Google Privacy Policy
            </a>
            . Browser GPS location tracking is strictly opt-in—activated only when you explicitly
            click &ldquo;Detect Area&rdquo; or &ldquo;Share Live GPS&rdquo;—and you can revoke
            location permission or go offline at any time.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">4. Direct Inbox Messages &amp; Storage</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Account credentials are handled by Firebase Authentication, and marketplace records
            (including private 1-to-1 Inbox conversations and Custom Offers) are stored in Google
            Cloud Firestore protected by participant-scoped security rules. We do not sell or rent
            personal contact details to third-party advertisers.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">5. Your Controls &amp; Choices</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Workers can toggle their public availability off or delete their public worker listing at
            any time from the Worker Profile panel. Customers can cancel open job requests before
            work starts and update their account contact details directly in their profile.
          </p>
        </section>

        <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap gap-5">
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate('/terms');
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/client-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/client-policy');
              }}
              className="text-slate-600 hover:text-slate-900"
            >
              Client Policy
            </a>
            <a
              href="/worker-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/worker-policy');
              }}
              className="text-slate-600 hover:text-slate-900"
            >
              Worker Policy
            </a>
          </div>
          <a
            href="/app"
            onClick={(e) => {
              e.preventDefault();
              navigate('/app');
            }}
            className="text-slate-600 hover:text-slate-900"
          >
            Return to Marketplace
          </a>
        </footer>
      </article>
    </div>
  );
}
