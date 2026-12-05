import Link from 'next/link';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getViewerPlan } from '@/lib/quota/server';
import LandingHeader from '@/app/(landing)/_components/Header';
import LandingFooter from '@/app/(landing)/_components/Footer';
import { CheckoutButton } from '@/app/_components/CheckoutButton';
import { ManagePlanButton } from '@/app/profile/account/billing-buttons';
import { PAYMENTS_ENABLED } from '@/lib/billing/flags';

export const metadata: Metadata = {
  title: 'Upgrade \u2014 HARDO',
  description: 'Switch to HARDO for unlimited interviews across all three rooms.',
};

export const dynamic = 'force-dynamic';

export default async function UpgradePage() {
  const viewer = await getViewerPlan();
  if (viewer.plan === 'anon') redirect('/login?next=/upgrade');

  const isPaid = viewer.plan === 'paid';

  return (
    <>
      <LandingHeader signedIn />
      <main>
        <section className="border-b border-line">
          <div className="max-w-page mx-auto px-6 pt-20 pb-16">
            <div className="kicker anim-rise d1 mb-3">Account {'\u00b7'} Subscription</div>
            <h1 className="anim-rise d2 font-serif text-[44px] md:text-[58px] font-light leading-[1.05] tracking-[-0.022em] max-w-3xl">
              {isPaid
                ? 'You\u2019re on HARDO. Unlimited.'
                : PAYMENTS_ENABLED ? 'Switch to HARDO. Unlimited interviews.' : 'New subscriptions are paused.'}
            </h1>
            <p className="anim-rise d3 mt-5 text-ink-2 max-w-2xl leading-relaxed">
              {isPaid
                ? 'Your subscription is active. Manage billing or cancel anytime below \u2014 access continues through the end of the current period.'
                : PAYMENTS_ENABLED
                  ? 'One plan, $14.99 a month, billed monthly. Cancel anytime. No annual lock-in.'
                  : 'We\u2019re not taking new subscriptions at the moment. Your free interview is still available.'}
            </p>
          </div>
        </section>

        <section className="border-b border-line">
          <div className="max-w-page mx-auto px-6 py-16 grid gap-10 md:grid-cols-2">
            <div className="lift border border-ink rounded-md p-8 bg-cream relative">
              <div className="absolute -top-3 left-8 bg-ink text-paper text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                {isPaid ? 'Current plan' : 'Subscription'}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">HARDO</div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-serif text-[56px] font-light leading-none">$14.99</span>
                <span className="text-[13px] text-muted">/ month {'\u00b7'} cancel anytime</span>
              </div>
              <ul className="mt-8 space-y-3 text-[14.5px] text-ink-2">
                <li>Unlimited interviews across Intern, Analyst, and Associate</li>
                <li>Voice answers with Whisper transcription</li>
                <li>Full history and trend tracking</li>
                <li>Full Knowledge Hub — playbooks and breakdowns</li>
                <li>Question Vault — unlimited Deep Dives on any question</li>
              </ul>

              {isPaid ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  <ManagePlanButton />
                  <Link
                    href="/profile"
                    className="inline-flex items-center text-[13.5px] text-ink-2 hover:text-ink"
                  >
                    Back to profile
                  </Link>
                </div>
              ) : (
                <div className="mt-8 flex flex-wrap gap-3">
                  <CheckoutButton />
                  <Link
                    href="/interview/setup"
                    className="inline-flex items-center text-[13.5px] text-ink-2 hover:text-ink"
                  >
                    Use my free interview first
                  </Link>
                </div>
              )}
            </div>

            <div className="lift border border-line rounded-md p-8 bg-paper">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Why upgrade</div>
              <h2 className="mt-3 font-serif text-[26px] font-medium leading-snug">
                Train for the room that decides the offer.
              </h2>
              <p className="mt-4 text-[14.5px] text-ink-2 leading-relaxed">
                The free interview is a single Intern-level session. HARDO opens up Analyst and Associate rooms, where the case is harder, follow-ups go deeper, and the bar is closer to a real superday.
              </p>
              <ul className="mt-6 space-y-2 text-[13.5px] text-ink-2">
                <li>{'\u2022'} Three rooms — Intern, Analyst, and Associate</li>
                <li>{'\u2022'} Unlimited interviews, not a single trial</li>
                <li>{'\u2022'} Question Vault — Deep Dive any question, up to 5 follow-ups</li>
                <li>{'\u2022'} Trend tracking session-over-session</li>
                <li>{'\u2022'} $14.99 {'\u00b7'} less than one hour with a tutor.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className="max-w-page mx-auto px-6 py-16">
            <div className="kicker mb-3">Billing FAQ</div>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
              <div className="border-t border-line pt-5">
                <h3 className="font-serif text-[18px] font-medium">When am I charged?</h3>
                <p className="mt-2 text-[14px] text-ink-2 leading-relaxed">The first charge is on the day you subscribe. After that, on the same day each month until you cancel.</p>
              </div>
              <div className="border-t border-line pt-5">
                <h3 className="font-serif text-[18px] font-medium">Can I cancel anytime?</h3>
                <p className="mt-2 text-[14px] text-ink-2 leading-relaxed">Yes. You keep access until the end of the period you{'\u2019'}ve already paid for. No partial refunds, no penalties.</p>
              </div>
              <div className="border-t border-line pt-5">
                <h3 className="font-serif text-[18px] font-medium">Do you offer annual?</h3>
                <p className="mt-2 text-[14px] text-ink-2 leading-relaxed">Not yet. Monthly only, so the bar to try and stop is low.</p>
              </div>
              <div className="border-t border-line pt-5">
                <h3 className="font-serif text-[18px] font-medium">Refunds?</h3>
                <p className="mt-2 text-[14px] text-ink-2 leading-relaxed">Email hello@hardo.app within 7 days of your first charge if HARDO didn{'\u2019'}t deliver \u2014 we{'\u2019'}ll refund the month.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </>
  );
}
