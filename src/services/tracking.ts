declare global {
  interface Window {
    fbq: (...args: unknown[]) => void;
    _fbq: (...args: unknown[]) => void;
  }
}

export interface TrackingEvent {
  event: string;
  params?: Record<string, unknown>;
}

const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;

let isInitialized = false;

export function initMetaPixel(): void {
  if (isInitialized || typeof window === 'undefined') return;

  if (!PIXEL_ID) {
    console.warn('[Tracking] Meta Pixel ID not configured');
    return;
  }

  const w = window as unknown as Record<string, unknown>;
  const d = document;

  if (w.fbq) return;

  const n = function (...args: unknown[]) {
    if (typeof n.callMethod === 'function') {
      n.callMethod.apply(n, args);
    } else {
      n.queue.push(args);
    }
  } as unknown as {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    push: (...args: unknown[]) => void;
    loaded: boolean;
    version: string;
  };

  w.fbq = n;
  w._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];

  const t = d.createElement('script');
  t.async = true;
  t.src = 'https://connect.facebook.net/en_US/fbevents.js';
  const s = d.getElementsByTagName('script')[0];
  if (s.parentNode) {
    s.parentNode.insertBefore(t, s);
  }

  (window.fbq as (...args: unknown[]) => void)('init', PIXEL_ID);
  (window.fbq as (...args: unknown[]) => void)('track', 'PageView');

  isInitialized = true;
  console.log('[Tracking] Meta Pixel initialized');
}

export function trackEvent(event: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || !window.fbq) return;

  try {
    window.fbq('trackCustom', event, params);
    console.log(`[Tracking] Event: ${event}`, params);
  } catch (error) {
    console.error(`[Tracking] Failed to track event: ${event}`, error);
  }
}

export function trackStandardEvent(event: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || !window.fbq) return;

  try {
    window.fbq('track', event, params);
    console.log(`[Tracking] Standard Event: ${event}`, params);
  } catch (error) {
    console.error(`[Tracking] Failed to track standard event: ${event}`, error);
  }
}

export const TrackingEvents = {
  pageView: () => trackStandardEvent('PageView'),
  quizStart: () => trackEvent('QuizStart'),
  quizStep: (step: number, questionId: string, answerValue: string) =>
    trackEvent('QuizStep', { step, question_id: questionId, answer_value: answerValue }),
  quizComplete: (profileId: string) =>
    trackEvent('QuizComplete', { profile_id: profileId }),
  viewContent: (contentName: string, contentType: string = 'product') =>
    trackStandardEvent('ViewContent', { content_name: contentName, content_type: contentType, value: 7.9, currency: 'USD' }),
  checkoutClick: (ctaType: 'primary' | 'secondary') =>
    trackEvent('CheckoutClick', { cta_type: ctaType }),
  initiateCheckout: (value: number = 7.9, currency: string = 'USD') =>
    trackStandardEvent('InitiateCheckout', { value, currency }),
  purchase: (value: number = 7.9, currency: string = 'USD', transactionId?: string) =>
    trackStandardEvent('Purchase', { value, currency, content_ids: ['mi-primera-cocina'], content_type: 'product', transaction_id: transactionId }),
} as const;

export function getUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  const utmParams: Record<string, string> = {};

  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key) => {
    const value = params.get(key);
    if (value) utmParams[key] = value;
  });

  return utmParams;
}

export function buildCheckoutUrl(baseUrl: string): string {
  if (!baseUrl) return '';

  const url = new URL(baseUrl);
  const utmParams = getUtmParams();

  Object.entries(utmParams).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  return url.toString();
}