
'use client';

/**
 * Enterprise Event Tracking Utility
 * Benchmarked by the Ajinkya Standard
 */
export const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      ...params,
      timestamp: new Date().toISOString(),
      platform: 'Ajinkya_Standard_V1',
    });
  }
};

export const ANALYTICS_IDS = {
  GA_MEASUREMENT_ID: 'G-XXXXXXXXXX', // Replace with production ID
  GTM_ID: 'GTM-XXXXXXX',
  CLARITY_ID: 'XXXXXXX',
};
