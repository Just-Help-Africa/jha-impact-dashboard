import { useEffect, useMemo, useState } from 'react';
import './DonateWidget.css';

type Fund = { slug: string; label: string; project: string | null; description: string };
type Frequency = { key: string; label: string };

export interface DonateWidgetProps {
  funds: Fund[];
  frequencies: Frequency[];
  presets: number[];
  /** Stripe payment links keyed "fund|frequency|amount" or "fund|frequency|custom". */
  links: Record<string, string>;
  /** Fallback when no Stripe links are configured yet. */
  fallbackUrl: string;
  contactEmail: string;
  initialFund?: string;
}

const money = (n: number) => '$' + n.toLocaleString('en-US');

export default function DonateWidget({ funds, frequencies, presets, links, fallbackUrl, contactEmail, initialFund }: DonateWidgetProps) {
  const [fund, setFund] = useState(initialFund && funds.some((f) => f.slug === initialFund) ? initialFund : funds[0].slug);
  const [frequency, setFrequency] = useState(frequencies[0].key);
  const [amount, setAmount] = useState<number | 'custom'>(presets.includes(100) ? 100 : presets[0]);
  const [custom, setCustom] = useState('');
  const ready = Object.keys(links).length > 0;

  // Honour ?project= in the URL on first render (static build cannot read it).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('project');
    if (q && funds.some((f) => f.slug === q)) setFund(q);
  }, []);

  const current = funds.find((f) => f.slug === fund)!;
  const customValue = Math.max(0, Math.floor(Number(custom) || 0));
  const chosen = amount === 'custom' ? customValue : amount;
  // Stripe payment links cannot take a custom amount on a recurring price, so "Other" is one-time only.
  const customOnly = amount === 'custom';
  useEffect(() => { if (customOnly && frequency !== 'once') setFrequency('once'); }, [customOnly, frequency]);

  const href = useMemo(() => {
    if (!ready) return fallbackUrl;
    const key = amount === 'custom' ? `${fund}|${frequency}|custom` : `${fund}|${frequency}|${amount}`;
    const link = links[key] || links[`${fund}|${frequency}|custom`];
    if (!link) return fallbackUrl;
    const u = new URL(link);
    u.searchParams.set('client_reference_id', fund);
    return u.toString();
  }, [ready, fund, frequency, amount, links, fallbackUrl]);

  const valid = amount !== 'custom' || customValue >= 5;
  const freqLabel = frequencies.find((f) => f.key === frequency)?.label.toLowerCase();

  return (
    <div className="dw" data-ready={ready ? 'yes' : 'no'}>
      <fieldset className="dw-group">
        <legend className="dw-legend">Where should your gift go?</legend>
        <div className="dw-funds">
          {funds.map((f) => (
            <label key={f.slug} className={'dw-fund' + (f.slug === fund ? ' on' : '')}>
              <input type="radio" name="fund" value={f.slug} checked={f.slug === fund} onChange={() => setFund(f.slug)} />
              <span className="dw-fund-label">{f.label}</span>
              <span className="dw-fund-desc">{f.description}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="dw-group">
        <legend className="dw-legend">How often?</legend>
        <div className="dw-seg" role="radiogroup">
          {frequencies.map((f) => (
            <button key={f.key} type="button" role="radio" aria-checked={f.key === frequency} className={f.key === frequency ? 'on' : ''} disabled={customOnly && f.key !== 'once'} onClick={() => setFrequency(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        {customOnly && <div className="dw-hint" style={{ marginTop: 8 }}>Custom amounts are one-time gifts. For monthly giving, pick a preset amount.</div>}
      </fieldset>

      <fieldset className="dw-group">
        <legend className="dw-legend">How much?</legend>
        <div className="dw-amounts">
          {presets.map((v) => (
            <button key={v} type="button" className={amount === v ? 'on' : ''} onClick={() => setAmount(v)} aria-pressed={amount === v}>
              {money(v)}
            </button>
          ))}
          <button type="button" className={amount === 'custom' ? 'on' : ''} onClick={() => setAmount('custom')} aria-pressed={amount === 'custom'}>
            Other
          </button>
        </div>
        {amount === 'custom' && (
          <label className="dw-custom">
            <span>$</span>
            <input type="number" min={5} step={1} inputMode="numeric" placeholder="Amount" value={custom} onChange={(e) => setCustom(e.target.value)} autoFocus />
            <span className="dw-hint">{ready ? 'You will enter the amount again on the secure Stripe page.' : 'Minimum $5.'}</span>
          </label>
        )}
      </fieldset>

      <div className="dw-summary">
        <div>
          <div className="dw-summary-amt">{chosen > 0 ? money(chosen) : '—'}{frequency !== 'once' && chosen > 0 ? <small> / {freqLabel?.replace('ly', '')}</small> : null}</div>
          <div className="dw-summary-to">to {current.label}</div>
        </div>
        <a className={'btn' + (valid ? '' : ' disabled')} href={valid ? href : undefined} aria-disabled={!valid} rel="noopener">
          {ready ? 'Give securely with Stripe' : 'Continue to secure donation'}
        </a>
      </div>

      <p className="dw-fine">
        {ready
          ? 'Card, Apple Pay and Google Pay, processed by Stripe. Just Help never sees your card details. A receipt with the EIN arrives by email.'
          : `Per-project giving is being connected. Until then your gift is processed on the existing secure donation page; email ${contactEmail} with the project name to restrict it.`}
      </p>
    </div>
  );
}
