import { useEffect, useMemo, useState } from 'react';
import './DonateWidget.css';

type Fund = { slug: string; label: string; project: string | null; description: string };
type Frequency = { key: string; label: string };
/** A golf place or sponsor level. `price` stays null until the tournament's prices are set. */
type GolfOption = { slug: string; label: string; description: string; price: number | null; fairValue: number | null };
type Golf = { title: string; options: GolfOption[] };
type Purpose = 'general' | 'project' | 'golf';

export interface DonateWidgetProps {
  funds: Fund[];
  golf: Golf;
  frequencies: Frequency[];
  presets: number[];
  /** Stripe payment links keyed "fund|frequency|amount" or "fund|frequency|custom". Golf uses "slug|once|price". */
  links: Record<string, string>;
  /** Fallback when no Stripe links are configured yet. */
  fallbackUrl: string;
  contactEmail: string;
}

const money = (n: number) => '$' + n.toLocaleString('en-US');

export default function DonateWidget({ funds, golf, frequencies, presets, links, fallbackUrl, contactEmail }: DonateWidgetProps) {
  const general = funds.find((f) => f.project === null) ?? funds[0];
  const projects = funds.filter((f) => f.project !== null);
  const [purpose, setPurpose] = useState<Purpose>('general');
  const [project, setProject] = useState(projects[0]?.slug ?? general.slug);
  const [golfSlug, setGolfSlug] = useState(golf.options[0].slug);
  const [frequency, setFrequency] = useState(frequencies[0].key);
  const [amount, setAmount] = useState<number | 'custom'>(presets.includes(100) ? 100 : presets[0]);
  const [custom, setCustom] = useState('');
  const ready = Object.keys(links).length > 0;

  // Honour ?project= (a project, or a golf option) and ?for=golf in the URL; the static build cannot read it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('project');
    if (q && projects.some((f) => f.slug === q)) { setPurpose('project'); setProject(q); }
    else if (q && golf.options.some((o) => o.slug === q)) { setPurpose('golf'); setGolfSlug(q); }
    else if (params.get('for') === 'golf') setPurpose('golf');
  }, []);

  const isGolf = purpose === 'golf';
  const golfOption = golf.options.find((o) => o.slug === golfSlug)!;
  const current = purpose === 'project' ? projects.find((f) => f.slug === project)! : general;
  const fund = current.slug;
  const customValue = Math.max(0, Math.floor(Number(custom) || 0));
  const chosen = isGolf ? golfOption.price ?? 0 : amount === 'custom' ? customValue : amount;
  // Stripe payment links cannot take a custom amount on a recurring price, so "Other" is one-time only.
  const customOnly = amount === 'custom';
  useEffect(() => { if (customOnly && frequency !== 'once') setFrequency('once'); }, [customOnly, frequency]);

  const golfLink = golfOption.price ? links[`${golfOption.slug}|once|${golfOption.price}`] : undefined;
  const href = useMemo(() => {
    const withRef = (link: string, ref: string) => {
      const u = new URL(link);
      u.searchParams.set('client_reference_id', ref);
      return u;
    };
    if (isGolf) {
      if (golfLink) return withRef(golfLink, golfOption.slug).toString();
      return `mailto:${contactEmail}?subject=${encodeURIComponent(`${golf.title}: ${golfOption.label}`)}`;
    }
    const link = links[`${fund}|${frequency}|${amount}`];
    if (!link) return fallbackUrl;
    const u = withRef(link, fund);
    // Carries a typed amount to Stripe, in cents. The donor can still change it there.
    if (amount === 'custom' && customValue >= 5) u.searchParams.set('prefilled_amount', String(customValue * 100));
    return u.toString();
  }, [isGolf, golfLink, golfOption, golf.title, contactEmail, fund, frequency, amount, customValue, links, fallbackUrl]);

  const valid = isGolf || amount !== 'custom' || customValue >= 5;
  const purposes: { key: Purpose; label: string; description: string }[] = [
    { key: 'general', label: general.label, description: general.description },
    { key: 'project', label: 'A project I choose', description: 'Pick one of the 2027 projects.' },
    { key: 'golf', label: golf.title, description: 'Come as a sponsor or as a player.' },
  ];

  return (
    <div className="dw" data-ready={ready ? 'yes' : 'no'}>
      <fieldset className="dw-group">
        <legend className="dw-legend">What would you like to support?</legend>
        <div className="dw-funds">
          {purposes.map((p) => (
            <label key={p.key} className={'dw-fund' + (p.key === purpose ? ' on' : '')}>
              <input type="radio" name="purpose" value={p.key} checked={p.key === purpose} onChange={() => setPurpose(p.key)} />
              <span className="dw-fund-label">{p.label}</span>
              <span className="dw-fund-desc">{p.description}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {purpose === 'project' && (
        <fieldset className="dw-group">
          <legend className="dw-legend">Which project?</legend>
          <div className="dw-funds">
            {projects.map((f) => (
              <label key={f.slug} className={'dw-fund' + (f.slug === project ? ' on' : '')}>
                <input type="radio" name="project" value={f.slug} checked={f.slug === project} onChange={() => setProject(f.slug)} />
                <span className="dw-fund-label">{f.label}</span>
                <span className="dw-fund-desc">{f.description}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {isGolf && (
        <fieldset className="dw-group">
          <legend className="dw-legend">How would you like to join?</legend>
          <div className="dw-funds">
            {golf.options.map((o) => (
              <label key={o.slug} className={'dw-fund' + (o.slug === golfSlug ? ' on' : '')}>
                <input type="radio" name="golf" value={o.slug} checked={o.slug === golfSlug} onChange={() => setGolfSlug(o.slug)} />
                <span className="dw-fund-label">{o.label}{o.price ? ` · ${money(o.price)}` : ''}</span>
                <span className="dw-fund-desc">{o.description}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!isGolf && (<>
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
            <span className="dw-hint">Minimum $5.</span>
          </label>
        )}
      </fieldset>
      </>)}

      <div className="dw-summary">
        <div>
          <div className="dw-summary-amt">
            {chosen > 0 ? money(chosen) : isGolf ? 'Price to come' : '$0'}
            {!isGolf && frequency === 'monthly' && chosen > 0 ? <small> / month</small> : null}
          </div>
          <div className="dw-summary-to">{isGolf ? `${golf.title}: ${golfOption.label}` : `to ${current.label}`}</div>
        </div>
        <a className={'btn' + (valid ? '' : ' disabled')} href={valid ? href : undefined} aria-disabled={!valid} rel="noopener">
          {isGolf ? (golfLink ? 'Continue to Stripe' : 'Email us about golf') : ready ? 'Give securely with Stripe' : 'Continue to secure donation'}
        </a>
      </div>

      <p className="dw-fine">
        {isGolf
          ? `${golfLink ? '' : 'The 2027 date, player price and sponsor levels are not set yet. '}Only the part of your payment above the value of what you receive, such as the round and meals, is tax-deductible.`
          : ready
          ? 'Processed by Stripe. Just Help never sees your card details. A receipt arrives by email.'
          : `Per-project giving is being connected. Until then your gift is processed on the existing secure donation page; email ${contactEmail} with the project name to restrict it.`}
      </p>
    </div>
  );
}
