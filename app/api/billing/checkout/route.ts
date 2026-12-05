import { NextResponse } from 'next/server';
import { getSupabaseServer } from '@/lib/supabase/server';
import { createCheckoutSession } from '@/lib/lemonsqueezy';
import { withLogging, logger } from '@/lib/observability';
import { rateLimitTake, rateLimitSubject, rateLimitedResponse } from '@/lib/rate-limit';
import { PAYMENTS_ENABLED, PAYMENTS_PAUSED_MESSAGE } from '@/lib/billing/flags';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const POST = withLogging('POST /api/billing/checkout', async (_req: Request, _ctx: { requestId: string }) => {
  // Hard gate: no new LemonSqueezy checkouts while payments are switched off.
  if (!PAYMENTS_ENABLED) {
    return NextResponse.json({ error: 'payments_disabled', message: PAYMENTS_PAUSED_MESSAGE }, { status: 403 });
  }

  const supabase = await getSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 });
  }

  const rl = await rateLimitTake(rateLimitSubject({ userId: user.id }), { bucket: 'billing.checkout', capacity: 10, windowSeconds: 300 });
  if (!rl.allowed) return rateLimitedResponse(rl);

  const variantId = process.env.LEMONSQUEEZY_VARIANT_ID;
  if (!variantId) {
    return NextResponse.json(
      { error: 'billing_not_configured', message: 'LEMONSQUEEZY_VARIANT_ID not set' },
      { status: 503 }
    );
  }

  // Fetch optional name from users row to prefill checkout.
  const { data: row } = await supabase
    .from('users')
    .select('email, nickname')
    .eq('id', user.id)
    .maybeSingle();

  // Build redirect URL back to /profile/account after successful purchase.
  const proto = process.env.NEXT_PUBLIC_SITE_PROTO ?? 'https';
  const host = process.env.NEXT_PUBLIC_SITE_HOST ?? 'hardo-app.bykoleksii.workers.dev';
  const redirectUrl = `${proto}://${host}/profile/account?upgraded=1`;

  try {
    const { url } = await createCheckoutSession({
      variantId,
      userId: user.id,
      email: row?.email ?? user.email ?? null,
      name: row?.nickname ?? null,
      redirectUrl,
    });
    logger.info('lemonsqueezy checkout created', { requestId: _ctx.requestId, userId: user.id });
    return NextResponse.json({ ok: true, url });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'unknown';
    return NextResponse.json({ error: 'checkout_failed', message: msg }, { status: 500 });
  }
});
