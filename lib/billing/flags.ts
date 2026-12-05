// Pure constants - safe to import from client components.
//
// Global switch for taking NEW payments. When false:
//   - POST /api/billing/checkout refuses to create LemonSqueezy checkouts
//     (the hard gate - covers every UI path and direct API calls);
//   - every buy button renders a "paused" notice instead of opening checkout.
// Existing subscriptions are NOT changed here: renewals and cancellations live in
// LemonSqueezy and keep syncing through the billing webhook, and the customer
// portal ("Manage plan") stays available so subscribers can still manage/cancel.
// To resume taking payments, flip this to true.
export const PAYMENTS_ENABLED = false;

export const PAYMENTS_PAUSED_MESSAGE = 'New subscriptions are paused right now.';
