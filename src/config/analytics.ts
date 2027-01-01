import { CAMPAIGN } from './campaign';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type CtaPlacement =
  | 'hero_banner'
  | 'hero_primary'
  | 'benefits_section'
  | 'pricing_section'
  | 'app_showcase'
  | 'final_cta'
  | 'sticky_bar';

let pageViewTracked = false;

function dispatchEvent(eventName: string, params: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch {
    // Never interrupt navigation or rendering
  }
}

export function trackLandingPageView() {
  if (pageViewTracked || typeof window === 'undefined') return;
  pageViewTracked = true;

  dispatchEvent('landing_page_view', {
    campaign: CAMPAIGN.name,
    offer_price: 399,
    regular_price: 612,
    savings: 213,
    currency: 'INR',
    page_path: window.location.pathname,
  });

  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'ViewContent', {
        content_name: CAMPAIGN.name,
        value: 399,
        currency: 'INR',
      });
    }
  } catch {
    // Ignore
  }
}

export function trackCtaClick(placement: CtaPlacement) {
  dispatchEvent('cta_click', {
    campaign: CAMPAIGN.name,
    placement,
    destination: CAMPAIGN.checkoutUrl,
    value: 399,
    currency: 'INR',
  });

  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: CAMPAIGN.name,
        content_category: placement,
        value: 399,
        currency: 'INR',
      });
    }
  } catch {
    // Ignore
  }
}
