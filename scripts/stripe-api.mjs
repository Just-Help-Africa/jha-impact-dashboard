// Minimal Stripe REST client: no SDK, just fetch with form encoding.
// The key comes from STRIPE_SECRET_KEY (setup) or STRIPE_SYNC_KEY (sync).

export function stripeClient(key, { fetchImpl = fetch, base = 'https://api.stripe.com/v1' } = {}) {
  if (!key) throw new Error('Missing Stripe key');
  const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded', 'Stripe-Version': '2024-06-20' };

  // Encode nested objects the way Stripe expects: a[b][c]=v, arr[0]=v
  const encode = (obj, prefix = '', out = new URLSearchParams()) => {
    for (const [k, v] of Object.entries(obj)) {
      const key = prefix ? `${prefix}[${k}]` : k;
      if (v == null) continue;
      if (Array.isArray(v)) v.forEach((item, i) => (typeof item === 'object' ? encode(item, `${key}[${i}]`, out) : out.append(`${key}[${i}]`, String(item))));
      else if (typeof v === 'object') encode(v, key, out);
      else out.append(key, String(v));
    }
    return out;
  };

  const call = async (method, path, params) => {
    const url = new URL(base + path);
    let body;
    if (method === 'GET' && params) url.search = encode(params).toString();
    else if (params) body = encode(params).toString();
    const res = await fetchImpl(url, { method, headers, body });
    const json = await res.json();
    if (!res.ok) throw new Error(`Stripe ${method} ${path}: ${json.error?.message || res.status}`);
    return json;
  };

  // Walk every page of a list endpoint.
  const listAll = async (path, params = {}) => {
    const out = [];
    let starting_after;
    for (;;) {
      const page = await call('GET', path, { limit: 100, ...params, starting_after });
      out.push(...page.data);
      if (!page.has_more) return out;
      starting_after = page.data[page.data.length - 1].id;
    }
  };

  return { get: (p, q) => call('GET', p, q), post: (p, b) => call('POST', p, b), listAll };
}

export const isTestKey = (key) => /^(sk|rk)_test_/.test(key || '');
