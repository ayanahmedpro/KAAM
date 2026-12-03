import type { AppRoute } from '../components/Navbar';

interface PolicyPageProps {
  navigate: (route: AppRoute) => void;
}

export function WorkerPolicyPage({ navigate }: PolicyPageProps) {
  return (
    <div className="kaam-page-canvas py-12 px-6">
      <article className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            کام · Kaam Governance · Worker Policy · کاریگر پالیسی
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Worker Policy</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            This Worker Policy outlines the professional standards, pricing transparency, live map
            location rules, and service history integrity required for all skilled workers on Kaam
            (کام).
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            1. Truthful Worker Title, Skills &amp; Starting Rates
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Workers must accurately state their full name, worker title, real trade specialties,
            years of experience, and starting rate in Rupees. Misrepresenting certifications or
            bidding on trades you cannot perform safely may result in listing removal.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            2. Honoring Accepted Offers &amp; Inbox Agreements
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            When you submit a bid on an open job or accept a Custom Offer inside the Inbox, you
            commit to the stated price, scope of work, and estimated arrival time. If extra
            replacement parts or hardware are needed on-site, explain costs clearly and obtain the
            client&apos;s approval before purchasing.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            3. Opt-In Live Location &amp; Availability
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Workers control their visibility with the &ldquo;Online / Offline&rdquo; toggle and
            explicitly opt-in &ldquo;Share Live GPS&rdquo; button. Only share live coordinates when
            available to travel for work. You may turn availability off or revoke browser location
            access at any time.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            4. Protecting Client Contact Privacy
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Client street addresses and phone numbers unlocked upon job acceptance may only be used
            to travel to the job site and coordinate that specific service. Sharing, reselling, or
            using client contact info for unsolicited messaging is strictly prohibited.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            5. Kind Behavior, Courtesy &amp; Respectful Demeanor (شائستہ گفتگو اور خوش اخلاقی)
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Professionalism on Kaam begins with warm, humble, and kind behavior. When visiting homes,
            builder floor sites, or offices, workers are ambassadors of honest craftsmanship and must:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5 leading-relaxed">
            <li>
              <strong>Courteous greetings &amp; respectful tone:</strong> Greet clients and their families
              respectfully (Assalam-o-Alaikum / Hello), speak gently, and explain technical solutions
              calmly without displaying impatience or irritation.
            </li>
            <li>
              <strong>Respect household privacy &amp; cleanliness:</strong> Keep the work area clean, clean up
              debris, sawdust, or pipe trimmings after work is done, and observe household boundaries and modesty.
            </li>
            <li>
              <strong>Patience &amp; transparent communication:</strong> Answer client questions honestly,
              clarify part costs before purchase, and resolve misunderstandings with a calm, smiling, and cooperative attitude.
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900">
            6. Honest Completion, Paid Tracking &amp; Quality Reviews
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Mark jobs &ldquo;Complete &amp; Service Paid&rdquo; only after work is finished and
            payment has been received. Every completed job updates your verified Completed Works
            record and makes you eligible for a public client star rating and review on your Kaam
            profile.
          </p>
        </section>

        <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap gap-5">
            <a
              href="/client-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/client-policy');
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              Read Client Policy
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacy');
              }}
              className="text-slate-600 hover:text-slate-900"
            >
              Privacy Policy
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
