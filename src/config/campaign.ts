export const CAMPAIGN = {
  name: 'Monkhood Club – New Year 2027 Special Offer',
  shortTitle: 'New Year 2027',
  themeLine: 'A Fresh Beginning. A Mindful Life. A Transformed You.',
  tagline: 'Aim for Transformation Within.',
  checkoutUrl: 'https://learn.monkhoodclub.com/web/checkout/6aed9b9c4b766e72f6352cc9',
  originalPrice: '₹612',
  offerPrice: '₹399',
  savingsAmount: '₹213',
  discountLabel: 'Approximately 35% OFF',
  discountShort: '~35% OFF',
  urgencyLabel: 'LIMITED-TIME NEW YEAR OFFER',
  bannerWebp: '/assets/aistudio/Monkhood_Club_New_Year_Offer_c4ce569d.webp',
  bannerWebpMobile: '/assets/aistudio/Monkhood_Club_New_Year_Offer_c4ce569d-mobile.webp',
  bannerPng: '/assets/aistudio/Monkhood_Club_New_Year_Offer_c4ce569d.png',
  bannerAlt:
    'Monkhood Club New Year 2027 Special Offer: Yearly Membership reduced from ₹612 to ₹399 (Save ₹213, approximately 35% off).',
  supportPhoneHref: 'tel:+918080024707',
  supportPhoneDisplay: '+91 8080024707',
  supportEmail: 'monkhoodlife@gmail.com',
} as const;

export const triggerHaptic = () => {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }
  } catch {
    // Ignore unsupported browsers
  }
};

const prefetched = new Set<string>();

export const prefetchCheckout = (url: string = CAMPAIGN.checkoutUrl) => {
  if (typeof document === 'undefined' || prefetched.has(url)) return;
  try {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    link.as = 'document';
    document.head.appendChild(link);
    prefetched.add(url);
  } catch {
    // Ignore
  }
};
