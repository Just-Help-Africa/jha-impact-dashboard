# Donations: how per-project giving works

Stripe, no server. Three parts.

1. **Setup script** (`scripts/stripe-setup.mjs`) creates, in your Stripe account, one product per fund in `data/giving.json`, a price for every preset amount (one-time and monthly) plus a custom-amount price, and a Payment Link for each. It writes the links to `data/stripe-links.json`. Safe to re-run: it reuses anything it already created.
2. **Donate page** (`src/components/DonateWidget.tsx`) lets the donor pick a fund, a frequency and an amount, and sends them to the matching Stripe checkout. Stripe sends them back to `/thank-you?project=…`.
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

- **Custom amounts.** Stripe lets the donor type the amount on its own page; the site cannot pre-fill it. Preset amounts go straight to a fixed checkout.
- **Monthly gifts** are Stripe subscriptions. The first payment and every renewal are counted toward the fund.
- **Covering the fee.** Not built in; Stripe Payment Links have no add-on. If wanted, add presets like $103 or note it on the page.
- **Receipts.** Turn on "Email customers about successful payments" in Stripe → Settings → Emails, and put the EIN and the 501(c)(3) line in the receipt footer text there.
- **Whole-project funders** are handled by email, then recorded by hand in `data/projects.json` (`raised`) or as a manual Stripe charge tagged with `metadata.fund`.
- **Changing funds.** Add or rename a fund in `data/giving.json`, re-run setup, commit the new links file. Old links keep working.
- **Budgets.** Progress bars need `budget` set on each 2027 project in `data/projects.json`. Until then they show "Budget to be published before fundraising opens".
