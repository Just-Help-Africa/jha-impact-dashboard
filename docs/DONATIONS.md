# Donations: how per-project giving works

Stripe, no server. Three parts.

1. **Setup script** (`scripts/stripe-setup.mjs`) creates, in your Stripe account, one product per fund in `data/giving.json`, a price for every preset amount (one-time and monthly) plus a custom-amount price, and a Payment Link for each. It writes the links to `data/stripe-links.json`. Safe to re-run: it reuses anything it already created.
2. **Donate page** (`src/components/DonateWidget.tsx`) asks what the donor wants to support: a general gift, a project they choose, or the golf tournament as a sponsor or a player. For gifts they pick one time or monthly and an amount. It sends them to the matching Stripe checkout. Stripe sends them back to `/thank-you?project=…`.
3. **Nightly sync** (`.github/workflows/stripe-sync.yml`, `scripts/stripe-sync.mjs`) sums every successful gift per fund with a read-only key and commits `data/raised.json`. The next deploy fills the progress bars on the fund page, the project pages and the impact dashboard.

Until step 1 has run, the donate page falls back to the existing Squarespace donation page and says so.

## Setting it up

**Keys.** In the Stripe dashboard, Developers → API keys → Create restricted key:

- *Setup key* (used once, by whoever runs the script): write access to Products, Prices and Payment Links. Delete it afterwards.
- *Sync key* (stored as the GitHub secret `STRIPE_SYNC_KEY`): read access to Charges, Checkout Sessions, Subscriptions and Invoices. Nothing else.

**Test first.** Toggle Stripe to test mode, create the two keys there, and run:

```bash
STRIPE_SECRET_KEY=rk_test_... SITE_URL=https://just-help-africa.github.io/jha-impact-dashboard node scripts/stripe-setup.mjs
```

Commit `data/stripe-links.json`, deploy, make a test gift with card 4242 4242 4242 4242, then run the sync with the test sync key and check `data/raised.json`.

**Then live.** Repeat with live-mode keys and the real site URL. Set `STRIPE_SYNC_KEY` under the repository's Settings → Secrets and variables → Actions. Run the "Sync donation totals from Stripe" workflow once by hand from the Actions tab; after that it runs nightly.

## Things to know

- **Custom amounts.** The amount typed on the site is carried to Stripe with `prefilled_amount`; the donor can still change it there. One time only. Preset amounts go straight to a fixed checkout.
- **Monthly gifts** are Stripe subscriptions. The first payment and every renewal are counted toward the fund.
- **Covering the fee.** Not built in; Stripe Payment Links have no add-on. If wanted, add presets like $103 or note it on the page.
- **Golf.** Options live under `golf` in `data/giving.json`. While `price` is null the page offers an email instead of a payment. Set `price` and `fairValue` (our good-faith estimate of what the person receives), one entry per sponsor level, then re-run setup.
- **Receipts.** Turn on "Successful payments" in Stripe → Settings → Business → Customer emails. Test payments never send one by themselves. For US charities that Stripe has verified, it adds a line with the legal name, the EIN and "No goods or services were provided". That line is right for gifts and wrong for golf, so settle how golf receipts are worded before golf goes on sale. See https://docs.stripe.com/receipts.
- **Whole-project funders** are handled by email, then recorded by hand in `data/projects.json` (`raised`) or as a manual Stripe charge tagged with `metadata.fund`.
- **Changing funds.** Add or rename a fund in `data/giving.json`, re-run setup, commit the new links file. Old links keep working.
- **Budgets.** Progress bars need `budget` set on each 2027 project in `data/projects.json`. Until then they show "Budget to be published before fundraising opens".
