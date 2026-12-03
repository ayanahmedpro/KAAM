import type { AppRoute } from '../components/Navbar';

interface PolicyPageProps {
  navigate: (route: AppRoute) => void;
}

export function ClientPolicyPage({ navigate }: PolicyPageProps) {
  return (
    <div className="kaam-page-canvas py-12 px-6">
      <article className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            کام · Kaam Governance · Client Policy
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Client Policy</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            This Client Policy sets clear standards for households, offices, and individuals who
            book skilled workers or negotiate custom offers on Kaam (کام).
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            1. Accurate Task Scope &amp; Fair Starting Budget
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Clients must select the appropriate service category (or specify their exact service
            under &ldquo;Other&rdquo;) and list the real work items needed. Clear checklists allow
            workers to bring the right tools and submit honest price offers without surprise on-site
            re-quotes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            2. Direct Inbox Communication &amp; Custom Offers
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Clients may message any registered worker directly through the Kaam Inbox before or
            after posting a job. When sending or accepting a Custom Offer inside Inbox with a
            specified work scope and Rupee amount, work officially begins only when{' '}
            <span className="font-semibold text-slate-900">
              both the client and the worker accept the offer
            </span>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            3. Privacy of Home Address &amp; Phone Number
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Your exact street address and contact number are stored separately from public job
            postings and revealed only to the worker whose offer you accept. For Custom Offers
            started in Inbox, you may confirm or share arrival instructions privately once the job
            starts.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            4. Timely Payment &amp; Honest Star Ratings
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Upon satisfactory completion of agreed tasks, clients must settle the agreed Rupee
            amount directly with the worker and confirm &ldquo;Complete &amp; Confirm Paid&rdquo;
            inside their requests dashboard. Verified star ratings and reviews must reflect genuine
            completed service experiences.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            5. Kind Behavior, Dignity &amp; Mutual Courtesy (خوش اخلاقی اور باہمی احترام)
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Every skilled technician and manual worker entering your home or site is an essential
            community partner deserving of dignity, hospitality, and kindness. Clients are expected to:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5 leading-relaxed">
            <li>
              <strong>Speak with politeness and kindness:</strong> Greet workers courteously, communicate
              requirements clearly without condescending, harsh, or abusive language, and listen patiently.
            </li>
            <li>
              <strong>Basic hospitality &amp; human decency:</strong> Offer clean drinking water, especially
              during extreme summer heat or strenuous physical labor. Provide safe and reasonable working space.
            </li>
            <li>
              <strong>Zero tolerance for mistreatment:</strong> Any form of verbal abuse, discrimination,
              threats, or unreasonable intimidation violates Kaam’s core ethos and leads to immediate account suspension.
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            6. Cancellations &amp; Workplace Safety
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Clients may cancel open requests at any time before a worker starts work. Safe access,
            honest communication, and prompt release of payment upon verified completion are mandatory on
            every booking.
          </p>
        </section>

        <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap gap-5">
            <a
              href="/worker-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/worker-policy');
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              Read Worker Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate('/terms');
              }}
              className="text-slate-600 hover:text-slate-900"
            >
              Terms &amp; Conditions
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
