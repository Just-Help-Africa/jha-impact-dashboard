#!/usr/bin/env node
// One-time (and re-runnable) Stripe setup for per-project giving.
//
//   STRIPE_SECRET_KEY=sk_test_... SITE_URL=https://... node scripts/stripe-setup.mjs
//   node scripts/stripe-setup.mjs --dry-run      (prints the plan, calls nothing)
//
// For every fund in data/giving.json it ensures:
//   one Product (metadata.fund = slug)
//   one Price per preset amount, one-time and monthly, plus a custom-amount one-time price
//   one Payment Link per price (metadata.fund = slug), redirecting to /thank-you?project=slug
// Golf options in giving.golf are added the same way once their `price` is set; until then they are skipped.
// and writes the links to data/stripe-links.json keyed "fund|frequency|amount".
// It is idempotent: existing products, prices and links are found by metadata and reused.

import { readFileSync, writeFileSync } from 'node:fs';
import { stripeClient, isTestKey } from './stripe-api.mjs';

const dry = process.argv.includes('--dry-run');
const giving = JSON.parse(readFileSync(new URL('../data/giving.json', import.meta.url)));
const org = JSON.parse(readFileSync(new URL('../data/org.json', import.meta.url)));
const key = process.env.STRIPE_SECRET_KEY;
const siteUrl = (process.env.SITE_URL || 'https://just-help-africa.github.io/jha-impact-dashboard').replace(/\/$/, '');
const cur = giving.currency;
const golf = giving.golf.options.filter((o) => o.price).map((o) => ({ ...o, label: `${giving.golf.title}: ${o.label}`, golf: true }));
const items = [...giving.funds, ...golf];

const plan = [];
for (const f of giving.funds) {
  for (const freq of giving.frequencies) {
    for (const amt of giving.presets) plan.push({ fund: f.slug, label: f.label, freq: freq.key, amount: amt });
  }
  plan.push({ fund: f.slug, label: f.label, freq: 'once', amount: 'custom' });
}
for (const o of golf) plan.push({ fund: o.slug, label: o.label, freq: 'once', amount: o.price });
for (const o of golf) if (o.fairValue == null) { console.error(`Set fairValue for ${o.slug} in data/giving.json: the tax wording needs it.`); process.exit(1); }

if (dry) {
  console.log(`Dry run. Site URL ${siteUrl}. Would ensure ${items.length} products and ${plan.length} prices + payment links:`);
  for (const p of plan) console.log(`  ${p.fund}|${p.freq}|${p.amount}`);
  process.exit(0);
}
if (!key) { console.error('Set STRIPE_SECRET_KEY (a secret key or a restricted key with write access to Products, Prices and Payment Links).'); process.exit(1); }

const stripe = stripeClient(key);
const mode = isTestKey(key) ? 'test' : 'live';
console.log(`Stripe ${mode} mode. Site URL ${siteUrl}.`);

// Existing objects, keyed by metadata so re-runs reuse them.
const products = await stripe.listAll('/products', { active: true });
const byFund = new Map(products.filter((p) => p.metadata?.fund).map((p) => [p.metadata.fund, p]));
const prices = await stripe.listAll('/prices', { active: true });
const priceKey = (pr) => pr.metadata?.key;
const priceByKey = new Map(prices.filter(priceKey).map((pr) => [priceKey(pr), pr]));
const paymentLinks = await stripe.listAll('/payment_links', { active: true });
const linkByKey = new Map(paymentLinks.filter((l) => l.metadata?.key).map((l) => [l.metadata.key, l]));

const links = {};
for (const f of items) {
  let product = byFund.get(f.slug);
  if (!product) {
    product = await stripe.post('/products', { name: `Just Help Africa: ${f.label}`, description: f.description, metadata: { fund: f.slug, project: f.project || '' } });
    console.log(`+ product ${f.slug}`);
  }
  for (const item of plan.filter((p) => p.fund === f.slug)) {
    const k = `${item.fund}|${item.freq}|${item.amount}`;
    let price = priceByKey.get(k);
    if (!price) {
      const body = { product: product.id, currency: cur, metadata: { key: k, fund: f.slug } };
      if (item.amount === 'custom') Object.assign(body, { custom_unit_amount: { enabled: true, minimum: 500, preset: 10000 } });
      else body.unit_amount = item.amount * 100;
      if (item.freq === 'monthly') body.recurring = { interval: 'month' };
      price = await stripe.post('/prices', body);
      console.log(`+ price ${k}`);
    }
    const after_completion = { type: 'redirect', redirect: { url: `${siteUrl}/thank-you?project=${f.slug}&session_id={CHECKOUT_SESSION_ID}` } };
    let link = linkByKey.get(k);
    // A link made for another address still sends donors back there, so point it at this one.
    if (link && link.after_completion?.redirect?.url !== after_completion.redirect.url) {
      link = await stripe.post(`/payment_links/${link.id}`, { after_completion });
      console.log(`~ payment link ${k} now returns to ${siteUrl}`);
    }
    if (!link) {
      link = await stripe.post('/payment_links', {
        line_items: [{ price: price.id, quantity: 1, ...(f.maxQuantity > 1 ? { adjustable_quantity: { enabled: true, minimum: 1, maximum: f.maxQuantity } } : {}) }],
        metadata: { key: k, fund: f.slug, project: f.project || '' },
        ...(item.freq === 'monthly' ? { subscription_data: { metadata: { fund: f.slug, project: f.project || '' } } } : { payment_intent_data: { metadata: { fund: f.slug, project: f.project || '' } } }),
        after_completion,
        allow_promotion_codes: false,
        billing_address_collection: 'auto',
        custom_text: { submit: { message: f.golf
          ? `Just Help, Inc. is a 501(c)(3), EIN ${org.ein}. We estimate the value of what you receive at $${f.fairValue}${f.maxQuantity > 1 ? ' per place' : ''}. Only the amount you pay above that is tax-deductible.`
          : `Just Help, Inc. is a 501(c)(3), EIN ${org.ein}. A receipt arrives by email.` } },
      });
      console.log(`+ payment link ${k}`);
    }
    links[k] = link.url;
  }
}

const out = { mode, generatedAt: new Date().toISOString(), siteUrl, links };
writeFileSync(new URL('../data/stripe-links.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote data/stripe-links.json with ${Object.keys(links).length} links (${mode}).`);
