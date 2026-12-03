import type { AppRoute } from '../components/Navbar';

interface LegalPageProps {
  navigate: (route: AppRoute) => void;
}

export function TermsConditionsPage({ navigate }: LegalPageProps) {
  return (
    <div className="kaam-page-canvas py-12 px-6">
      <article className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            کام · Kaam Legal · Effective November 24, 2026
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            By creating an account, posting a service request, messaging in Inbox, or submitting
            worker price offers on Kaam (کام), you agree to these Terms &amp; Conditions along with
            our Client Policy and Worker Policy.
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">1. Role of the Kaam Platform</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Kaam is a direct service coordination marketplace connecting customers who need trade
            work (plumbing, carpentry, house cleaning, ironing/pressing, electrical, AC servicing,
            and custom services) with independent skilled workers. Workers operate independently and
            are not employees of Kaam.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            2. Direct Offers &amp; Mutual Inbox Agreements
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Customers may post open requests or negotiate directly in the Inbox. Either party may
            send a Custom Offer detailing the work and Rupee price. A binding work arrangement forms
            when the customer accepts a bid on an open request or when both client and worker accept
            a Custom Offer in Inbox.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">3. Google Maps Features</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            This application integrates Google Maps Platform features to display nearby worker
            locations and route tracking. By using map views, you agree to be bound by the{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline"
            >
              Google Maps/Google Earth Additional Terms of Service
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
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">4. Cancellations &amp; Conduct</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Customers may cancel open requests at any time prior to completion. Both customers and
            workers agree to treat each other respectfully, honor our Client Policy and Worker
            Policy, maintain safe working conditions, and refrain from spam offers or fraudulent
            reviews.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">5. Verified Reviews &amp; Feedback</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Ratings and written reviews can only be submitted once per completed job by the customer
            who hired the assigned worker. Reviews are permanent and reflect real completed
            engagements.
          </p>
        </section>

        <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap gap-5">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacy');
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              Privacy Policy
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
