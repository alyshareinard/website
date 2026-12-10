const env = import.meta.env;

const clean = (v: unknown): string | undefined =>
  typeof v === 'string' && /^https?:\/\//.test(v.trim()) ? v.trim() : undefined;

/**
 * Tip jar links (Ko-fi, Buy Me a Coffee, a Stripe Payment Link, …). In-app purchases don't exist on the
 * web, so the Support tab is only shown when at least one of these is set.
 */
export const COCOA_TIP_URL = clean(env.VITE_TIP_COCOA_URL);
export const PAIN_TIP_URL = clean(env.VITE_TIP_PAIN_URL);
export const SUPPORT_ENABLED = Boolean(COCOA_TIP_URL || PAIN_TIP_URL);
