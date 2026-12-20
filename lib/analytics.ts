import { siteConfig } from './seo';

// ──────────────────────────────────────────────────────────────────────────
// Count successful form submissions as leads. A phone tap signals intent
// only. A completed call requires separate call records.
// Ads note: we fire the Google Ads conversion ONLY for form submissions,
// using the shared label below. Phone taps pass adsLabel=null on purpose —
// Google already tracks calls via its hosted "Calls from ads" / "Clicks to
// call" actions, so firing an Ads conversion here too would double-count in
// bidding. Do NOT add a phone Ads label without first retiring those.

const landingPage = typeof window === 'undefined' ? '' : window.location.pathname;
const GADS_ID = siteConfig.gads; // 'AW-16516759047'

// Shared Google Ads conversion label for form submissions. Per-surface labels
// (contact vs. free-estimate) can replace this later for cleaner attribution.
export const FORM_CONVERSION_LABEL = 'mXt_CJjNyaMZEIf85sM9';

type LeadMethod = 'form' | 'phone';

interface LeadOptions {
  source: string;             // 'contact' | 'free-estimate' | 'phone'
  method: LeadMethod;
  adsLabel?: string | null;   // Google Ads conversion label; null = GA4 only
  extra?: Record<string, unknown>;
}

export function trackLead({ source, method, adsLabel = null, extra = {} }: LeadOptions) {
  if (typeof window === 'undefined') return;
  const gtag = (window as any).gtag;
  if (!gtag) return;

  // Keep first landing context in memory across Next.js navigation. Never
  // include raw query strings, form fields or contact details.
  const context = {
    landing_page: landingPage,
    landing_language: /^\/fr(?:\/|$)/.test(landingPage) ? 'fr' : 'en',
    language: document.documentElement.lang,
  };
  if (method === 'phone') {
    gtag('event', 'phone_click', { source, method, ...context });
    return;
  }
  gtag('event', 'generate_lead', { source, method, ...context, ...extra });

  // Google Ads conversion (form submissions only). Parallel to GA4, for bidding.
  if (adsLabel) {
    gtag('event', 'conversion', { send_to: `${GADS_ID}/${adsLabel}` });
  }
}
