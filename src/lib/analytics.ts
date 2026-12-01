'use client';

import { track } from '@vercel/analytics';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function trackWhatsAppClick(location: string, pagePath?: string) {
  const path = pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/');

  // 1. Google Analytics 4 (GA4)
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', {
      button_location: location,
      page_path: path,
    });
  }

  // 2. Microsoft Clarity (Custom Event + Session Tags for instant filtering)
  if (typeof window !== 'undefined' && typeof window.clarity === 'function') {
    window.clarity('event', 'whatsapp_click');
    window.clarity('set', 'whatsapp_button', location);
    window.clarity('set', 'whatsapp_page', path);
  }

  // 3. Vercel Analytics (First-party, resilient against ad blockers)
  try {
    track('whatsapp_click', { location, page: path });
  } catch {
    // Ignore analytics errors so navigation is never blocked
  }
}
