import {
  FALLBACK_DESTINATIONS,
  FALLBACK_GALLERY,
  FALLBACK_REVIEWS,
  FALLBACK_SETTINGS,
  FALLBACK_TOURS,
} from '../data/fallbackData';
import { isStandaloneMode } from './assets';
import { calculateDaysAndNights, validateFutureTravelDates } from './dates';

function getApiBase() {
  return isStandaloneMode() ? 'http://localhost:5000/api' : '/api';
}

function handleOfflineFallback(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();

  if (method === 'GET') {
    if (path === '/settings') return FALLBACK_SETTINGS;
    if (path.startsWith('/tours/')) {
      const slug = path.replace('/tours/', '').split('?')[0];
      const match = FALLBACK_TOURS.find((t) => t.slug === slug);
      if (!match) throw new Error('Tour not found.');
      return match;
    }
    if (path.startsWith('/tours')) return FALLBACK_TOURS;
    if (path.startsWith('/destinations/')) {
      const slug = path.replace('/destinations/', '').split('?')[0];
      const match = FALLBACK_DESTINATIONS.find((d) => d.slug === slug);
      if (!match) throw new Error('Destination not found.');
      return match;
    }
    if (path.startsWith('/destinations')) return FALLBACK_DESTINATIONS;
    if (path.startsWith('/gallery')) return FALLBACK_GALLERY;
    if (path.startsWith('/reviews')) return FALLBACK_REVIEWS;
    if (path === '/admin/me') return { authenticated: false };
  }

  if (method === 'POST' && path === '/inquiries/booking') {
    const body = typeof options.body === 'string' ? JSON.parse(options.body) : options.body || {};
    const dateErr = validateFutureTravelDates(body.arrivalDate, body.departureDate);
    if (dateErr) throw new Error(dateErr);
    const { days, nights } = calculateDaysAndNights(body.arrivalDate, body.departureDate);
    return {
      message:
        'Your tour inquiry has been prepared! Please note that your booking is not yet confirmed — our Sri Lanka travel specialists will contact you promptly via WhatsApp to confirm availability.',
      inquiry: { ...body, days, nights, status: 'new' },
    };
  }

  if (method === 'POST' && path === '/inquiries/contact') {
    const body = typeof options.body === 'string' ? JSON.parse(options.body) : options.body || {};
    return {
      message:
        'Thank you for contacting Serene Srilanka Tours! Complete sending your message in WhatsApp so our Moragalla team can reply immediately.',
      inquiry: { ...body, status: 'new' },
    };
  }

  if (method === 'POST' && path === '/reviews') {
    return {
      message:
        'Thank you for your review! Please start the Serene backend server (Start-Serene-Tours.bat) to persist new reviews into the database.',
    };
  }

  throw new Error('Server connection required for this action. Run Start-Serene-Tours.bat or npm start.');
}

export async function apiRequest(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = isFormData
    ? options.headers || {}
    : {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      };

  const standalone = isStandaloneMode();
  const controller = standalone ? new AbortController() : null;
  const timer = standalone ? setTimeout(() => controller.abort(), 1200) : null;

  try {
    const response = await fetch(`${getApiBase()}${path}`, {
      credentials: standalone ? 'omit' : 'include',
      ...(controller ? { signal: controller.signal } : {}),
      ...options,
      headers,
      body:
        options.body && !isFormData && typeof options.body !== 'string'
          ? JSON.stringify(options.body)
          : options.body,
    });
    if (timer) clearTimeout(timer);

    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = { message: text };
    }

    if (!response.ok) {
      const error = new Error(data?.error || data?.message || `Request failed (${response.status})`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    if (timer) clearTimeout(timer);
    if (standalone && (!err.status || err.status >= 404 || err.name === 'AbortError' || err.name === 'TypeError')) {
      return handleOfflineFallback(path, options);
    }
    throw err;
  }
}
