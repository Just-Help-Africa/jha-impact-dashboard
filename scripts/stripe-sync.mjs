#!/usr/bin/env node
// Nightly totals: sums every successful gift per fund and writes data/raised.json.
//
//   STRIPE_SYNC_KEY=rk_live_... node scripts/stripe-sync.mjs
//
// Use a RESTRICTED key with read-only access to Charges and Checkout Sessions.
// Amounts are in cents. A fund's total counts:
//   - one-time gifts: completed Checkout Sessions (mode=payment) from our payment links
//   - monthly gifts: every paid charge whose invoice belongs to a subscription tagged with the fund
// Refunded charges are excluded.

import { readFileSync, writeFileSync } from 'node:fs';
import { stripeClient, isTestKey } from './stripe-api.mjs';

const key = process.env.STRIPE_SYNC_KEY;
if (!key) { console.error('Set STRIPE_SYNC_KEY (restricted, read-only: Charges, Checkout Sessions, Subscriptions).'); process.exit(1); }
const giving = JSON.parse(readFileSync(new URL('../data/giving.json', import.meta.url)));
// Golf keeps its own totals, so fees never count as gifts to a project or the general fund.
const fundSlugs = new Set([...giving.funds, ...giving.golf.options].map((f) => f.slug));
const stripe = stripeClient(key);

const totals = {};
const add = (fund, amount, customer) => {
  if (!fundSlugs.has(fund)) fund = 'general';
  const t = (totals[fund] ||= { amount: 0, gifts: 0, donors: 0, _c: new Set() });
  t.amount += amount; t.gifts += 1; if (customer) t._c.add(customer);
};

// Every charge: the source of truth for money that actually arrived.
const charges = await stripe.listAll('/charges', { expand: ['data.invoice.subscription'] });
for (const c of charges) {
  if (c.status !== 'succeeded' || c.refunded) continue;
  const net = c.amount - (c.amount_refunded || 0);
  const fund = c.metadata?.fund || c.invoice?.subscription?.metadata?.fund || c.invoice?.subscription_details?.metadata?.fund;
  if (!fund) continue; // not one of ours (store orders, Squarespace, manual charges)
  add(fund, net, c.customer || c.billing_details?.email);
}

for (const t of Object.values(totals)) { t.donors = t._c.size; delete t._c; }
const out = { updatedAt: new Date().toISOString(), mode: isTestKey(key) ? 'test' : 'live', totals };
writeFileSync(new URL('../data/raised.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote data/raised.json:`, Object.entries(totals).map(([k, t]) => `${k} $${(t.amount / 100).toFixed(0)} (${t.gifts} gifts)`).join(', ') || 'no gifts yet');
