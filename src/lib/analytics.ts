
'use client';

/**
 * Enterprise Event Tracking Utility
 * Benchmarked by the Ajinkya Standard
 * Dummy IDs for National Simulation
 */
export const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      ...params,
      timestamp: new Date().toISOString(),
      platform: 'Ajinkya_Standard_V2026',
      mode: process.env.NEXT_PUBLIC_SIMULATION_MODE === 'true' ? 'Simulation' : 'Production'
    });
  }
};

export const ANALYTICS_IDS = {
  GA_MEASUREMENT_ID: 'G-76X6KCTN9Q',
  GTM_ID: 'GTM-DUMMY-2026-AJINKYA',
  CLARITY_ID: 'AJINKYA_SIM_2026',
};
